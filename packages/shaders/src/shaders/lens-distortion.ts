import type { ShaderMotionParams } from '../shader-mount.js';
import { type ShaderSizingParams, type ShaderSizingUniforms } from '../shader-sizing.js';
import { declarePI, proceduralHash21, rotation2 } from '../shader-utils.js';

export const lensDistortionMeta = {
  maxSamples: 50,
} as const;

/**
 *
 * Lens Distortion image filter separates an image into shifting color layers
 * (recreating the chromatic aberration of a lens) and warps the image geometry,
 * curving it outward or inward like barrel and pincushion distortion.
 *
 * Fragment shader uniforms:
 * - u_image (sampler2D): Source image texture, premultiplied alpha
 * - u_imageAspectRatio (float): Aspect ratio of the source image
 * - u_imageIsHtml (bool): true when u_image is HTML. HTML is drawn 1:1, so the spread and its noise don't scale with the
 *   canvas. The lens itself (bulge, circle, focus zones) belongs to the frame, so it stays relative to the frame and centered in it
 * - u_spread (float): Color split strength, how far the layers are pushed apart; the master control for chromatic aberration: at 0 there is no split and other color controls do nothing (no limits, recommended 0 to 1)
 * - u_bias (float): Color distribution along the spread: 0 = even, toward ±1 = bunched at one end of the fan and spread out at the other, needs spread > 0, count > 2 (no limits, recommended -1 to 1)
 * - u_angle (float): Angle of the color spread in degrees, needs spread > 0, perspective < 1
 * - u_perspective (float): Spread direction: 0 = straight line along angle, 1 = radial burst from the center, needs spread > 0 (no limits, recommended 0 to 1)
 * - u_count (float): Number of color layers in the spread: more blend into a blur, fewer stay as separate ghost copies, needs spread > 0 (2 to 50, integer)
 * - u_dispersion (float): Color dispersion: 1 = each layer gets its own spectrum color for a chromatic aberration look, 0 = all layers keep the image color for a plain blur, needs spread > 0 (min 0, recommended 0 to 1)
 * - u_dispersionShift (float): Where dispersion applies: 0 = whole image, -1 = soft circular center zone only, 1 = edges only, needs spread > 0, dispersion > 0 (no limits, recommended -1 to 1)
 * - u_dispersionColor (float): Rotates the colors around the hue wheel, 0 to 1 for a full turn, needs spread > 0, dispersion > 0 (0 to 1)
 * - u_focusCenter (float): Reduces the spread in a circular center zone: 0 = full spread, higher = layers move closer, creating a focus illusion, needs spread > 0 (0 to 1)
 * - u_focusEdges (float): Reduces the spread along the image edges: 0 = full spread, 1 = original image at the edges whatever the spread, needs spread > 0 (0 to 1)
 * - u_swirl (float): Bends the spread around the image center so layers trail along circles like a vortex; each layer rotates by an angle growing along the spread, fading out beyond the inscribed circle, needs spread > 0 (no limits, recommended -1 to 1)
 * - u_noise (float): Noise distortion over the spread direction within the spread distance, needs spread > 0 (min 0, recommended 0 to 1)
 * - u_noiseFrequency (float): Noise frequency (scale), higher value gives more detailed distortion, needs spread > 0, noise > 0 (min 0, recommended 0 to 1)
 * - u_noiseOffset (float): Moves the noise diagonally; works as a seed for a different scatter, needs spread > 0, noise > 0 (no limits, recommended 0 to 1)
 * - u_lensBulge (float): Lens warp of the image geometry, applied before the color spread: 0 = flat, positive = fisheye bulge, negative = pincushion; strong positive values fade the corners (no limits, recommended -1 to 1)
 * - u_lensCircle (float): Squeezes pixels outside the circle inward: 0 = off, 1 = exact circular image at any lensBulge; near the rim it also makes the spread radial and damps it, keeping the edge clean (no limits, recommended 0 to 1)
 * - u_grainMixer (float): Scatters the spread with grain noise, breaking up the edges of the colored layers, needs spread > 0 (min 0, recommended 0 to 1)
 * - u_grainOverlay (float): Post-processing b/w grain overlay (min 0, recommended 0 to 1)
 * - u_imageX (float): Pans the image horizontally behind the effect without moving the effect, 0 = centered (no limits, recommended -1 to 1)
 * - u_imageY (float): Pans the image vertically behind the effect without moving the effect, 0 = centered (no limits, recommended -1 to 1)
 *
 * Vertex shader outputs (used in fragment shader):
 * - v_imageUV (vec2): Image UV coordinates with global sizing (rotation, scale, offset, etc) applied
 *
 * Vertex shader uniforms:
 * - u_resolution (vec2): Canvas resolution in pixels
 * - u_pixelRatio (float): Device pixel ratio
 * - u_originX (float): Reference point for positioning world width in the canvas (0 to 1)
 * - u_originY (float): Reference point for positioning world height in the canvas (0 to 1)
 * - u_fit (float): How to fit the rendered shader into the canvas dimensions (0 = none, 1 = contain, 2 = cover)
 * - u_scale (float): Overall zoom level of the graphics
 * - u_rotation (float): Overall rotation angle of the graphics in degrees
 * - u_offsetX (float): Horizontal offset of the graphics center (no limits, recommended -1 to 1)
 * - u_offsetY (float): Vertical offset of the graphics center (no limits, recommended -1 to 1)
 * - u_imageAspectRatio (float): Aspect ratio of the source image
 *
 */

// language=GLSL
export const lensDistortionFragmentShader: string = `#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;
uniform bool u_imageIsHtml;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_spread;
uniform float u_bias;
uniform float u_angle;
uniform float u_perspective;
uniform float u_count;
uniform float u_dispersion;
uniform float u_dispersionShift;
uniform float u_dispersionColor;
uniform float u_focusCenter;
uniform float u_focusEdges;
uniform float u_swirl;
uniform float u_noise;
uniform float u_noiseFrequency;
uniform float u_noiseOffset;
uniform float u_lensBulge;
uniform float u_lensCircle;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_imageX;
uniform float u_imageY;

in vec2 v_imageUV;

out vec4 fragColor;

${declarePI}
${proceduralHash21}
${rotation2}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1., 0.));
  float c = hash21(i + vec2(0., 1.));
  float d = hash21(i + vec2(1., 1.));
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float getUvFrame(vec2 uv) {
  vec2 invAA = 1. / clamp(fwidth(uv), 1e-5, .02);
  vec2 lo = clamp(uv * invAA + .5, 0., 1.);
  vec2 hi = clamp((1. - uv) * invAA + .5, 0., 1.);
  return lo.x * hi.x * lo.y * hi.y;
}

vec4 sampleOverWhite(vec2 uv) {
  vec4 img = texture(u_image, uv);
  float frame = getUvFrame(uv);
  float cover = img.a * frame;
  return vec4(1. - cover + img.rgb * frame, cover);
}

vec3 hueColor(float hue) {
  vec3 rgb = clamp(abs(mod(hue * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
  rgb = rgb * rgb * (3. - 2. * rgb);
  return rgb;
}
                                            
float boxInradius() {
  return .5 * min(u_imageAspectRatio, 1.);
}

float boxOutradius() {
  return .5 * length(vec2(u_imageAspectRatio, 1.));
}

float spreadReach() {
  float spread = abs(u_spread);
  return .7 * pow(spread, 1.3 + 2.7 * spread);
}

float innerCircleMask(float radius, float inradius) {
  return 1. - smoothstep(.5 * inradius, 1.1 * inradius, radius);
}

float dispersionCurve(float t, float biasPow) {
  float mirroredT = u_bias < 0. ? 1. - t : t;
  float curved = pow(mirroredT, biasPow);
  return u_bias < 0. ? 1. - curved : curved;
}

vec2 getSpread(vec2 fromCenter, float radius, vec2 warpedUV, float edgeAA, float inradius, float outradius, float reach, float htmlScale, out float outStrength) {
  float angleRad = radians(u_angle);
  vec2 uniformDir = vec2(cos(angleRad), sin(angleRad));

  float invInradius = 1. / inradius;
  vec2 radialDir = fromCenter * invInradius;
  float maxLen = (outradius + reach) * invInradius;
  float radialLen = radius * invInradius;
  if (radialLen > maxLen) radialDir *= maxLen / radialLen;
  vec2 spreadDir = mix(uniformDir, radialDir, u_perspective);

  float bandProximity = smoothstep(inradius * .8, inradius, radius);
  float lensCircleMaxing = bandProximity * u_lensCircle * u_lensCircle * u_lensCircle;
  spreadDir = mix(spreadDir, radialDir, lensCircleMaxing);

  vec2 warpedAbs = abs(warpedUV - .5);
  float inner = mix(1., smoothstep(0., mix(inradius, outradius, u_focusCenter), radius), u_focusCenter);
  float boxDist = max(warpedAbs.x, warpedAbs.y) * 2.;
  float outer = mix(1., 1. - min(boxDist, 1.), u_focusEdges);
  float strength = inner * outer;

  strength *= mix(1., mix(.15, .03, max(-u_lensBulge, 0.)), lensCircleMaxing);

  vec2 outside = max(warpedAbs - .5, 0.);
  float margin = max(reach * length(spreadDir) * (1. - u_lensCircle), edgeAA);
  strength *= 1. - smoothstep(0., margin, length(outside));

  outStrength = strength;
  vec2 axis = spreadDir * (reach * strength);

  if (u_noise > 0.) {
    float turn = (valueNoise(fromCenter * htmlScale * u_noiseFrequency * 18. + u_noiseOffset * 30.) - .5) * 2. * u_noise;
    float cs = cos(turn), sn = sin(turn);
    axis = mat2(cs, -sn, sn, cs) * axis;
  }

  axis.x /= u_imageAspectRatio;
  return axis;
}

vec2 lensWarp(vec2 fromCenter, float radius, float inradius, out float bulgeFade) {
  bulgeFade = 1.;
  if (u_lensBulge == 0. && u_lensCircle <= 0.) return fromCenter;
  if (radius < 1e-5) return fromCenter;
  
  float r = radius;

  if (u_lensBulge != 0.) {
    float rn = radius / inradius;
    float bulge = abs(u_lensBulge) * (u_lensBulge > 0. ? 1.4 : 1.2);
    if (u_lensBulge > 0.) bulgeFade = 1. - smoothstep(1.45, 1.53, rn * bulge);
    float map = u_lensBulge > 0.
      ? tan(min(rn * bulge, 1.53)) / tan(bulge)
      : atan(rn * tan(bulge)) / bulge;
    float bulgeScale = map / rn;
    fromCenter *= bulgeScale;
    r *= bulgeScale;
  }

  if (u_lensCircle > 0.) {
    vec2 dir = fromCenter / max(r, 1e-5);
    vec2 halfBox = vec2(u_imageAspectRatio, 1.) * .5;
    float rBox = min(halfBox.x / max(abs(dir.x), 1e-4), halfBox.y / max(abs(dir.y), 1e-4));
    float band = inradius * mix(.03, .2, .5 * (u_lensBulge + 1.));
    float innerEdge = inradius - band;
    float over = smoothstep(0., 1., (r - innerEdge) / band);
    float g = r + (rBox - inradius) * pow(over, 14.);
    fromCenter = dir * mix(r, g, u_lensCircle);
  }

  return fromCenter;
}

void main() {
  vec2 uv = v_imageUV;

  float invAspect = 1. / u_imageAspectRatio;
  float inradius = boxInradius();
  float outradius = boxOutradius();
  float htmlScale = 1.;
  if (u_imageIsHtml) {
    htmlScale = u_resolution.y / u_pixelRatio / 1000.;
  }
  float reach = spreadReach() / htmlScale;

  vec2 fromCenter = uv - .5;
  fromCenter.x *= u_imageAspectRatio;
  float radius = length(fromCenter);

  float bulgeFade;
  vec2 warpedFromCenter = lensWarp(fromCenter, radius, inradius, bulgeFade);
  vec2 baseUV = vec2(warpedFromCenter.x * invAspect, warpedFromCenter.y) + .5;

  vec2 baseDerivative = fwidth(baseUV);
  float edgeAA = clamp(2. * max(baseDerivative.x, baseDerivative.y), .001, .02);

  float spreadStrength;
  vec2 spreadAxis = getSpread(fromCenter, radius, baseUV, edgeAA, inradius, outradius, reach, htmlScale, spreadStrength);
  if (u_spread < 0.) spreadAxis = -spreadAxis;

  vec2 grainUV = vec2(0.);
  if (u_grainMixer > 0. || u_grainOverlay > 0.) {
    vec2 dudx = dFdx(v_imageUV);
    vec2 dudy = dFdy(v_imageUV);
    grainUV = (v_imageUV - .5) * (.8 / vec2(length(dudx), length(dudy))) + .5;
  }

  if (u_grainMixer > 0.) {
    float grainSeed = valueNoise(grainUV);
    vec2 jit = fract(grainSeed * vec2(157.31, 113.57)) * 2. - 1.;
    spreadAxis += jit * .3 * u_grainMixer * length(spreadAxis);
  }

  float count = floor(u_count);
  int countInteger = int(count);

  float invCount = 1. / count;
  float invSpan = 1. / max(count - 1., 1.);
  float hueBase = u_dispersionColor + .5;
  float biasPower = 1. + 2. * abs(u_bias);
  vec2 tapBias = .5 - vec2(u_imageX, u_imageY);

  float centerAmount = clamp(1. - u_dispersionShift, 0., 1.);
  float edgesAmount = clamp(1. + u_dispersionShift, 0., 1.);
  float shiftCircle = exp2(u_dispersionShift - clamp(u_dispersionShift, -1., 1.));
  float dispersion = u_dispersion * mix(edgesAmount, centerAmount, innerCircleMask(radius, inradius * shiftCircle));
  float dispersionPower = pow(dispersion, .8);

  float warpedRadius = length(warpedFromCenter);
  float swirlAngle = u_swirl * .4 * PI * spreadStrength * u_spread * min(1., inradius / max(warpedRadius, 1e-4));

  vec3 colorSum = vec3(0.);
  vec3 weightSum = vec3(0.);
  float coverSum = 0.;

  for (int i = 0; i < ${lensDistortionMeta.maxSamples}; i++) {
    if (i >= countInteger) break;

    float layer = float(i);
    float hue = hueBase + layer * invCount;

    float spread = layer * invSpan;
    if (u_bias != 0.) spread = dispersionCurve(spread, biasPower);

    // mix(axis, -axis, spread) is axis scaled by the signed position along the fan
    float fanPos = 1. - 2. * spread;
    vec2 tapUV = baseUV + spreadAxis * fanPos - .5;

    if (u_swirl != 0.) {
      tapUV.x *= u_imageAspectRatio;
      tapUV = rotate(tapUV, swirlAngle * fanPos);
      tapUV.x *= invAspect;
    }

    vec4 tap = sampleOverWhite(tapUV + tapBias);
    vec3 weight = 1. - dispersionPower * hueColor(hue);

    colorSum += tap.rgb * weight;
    weightSum += weight;
    coverSum += tap.a;
  }

  vec3 color = colorSum / max(weightSum, 1e-4);
  float coverAvg = coverSum * invCount;

  float ground = min(color.r, min(color.g, color.b));
  float alpha = max(coverAvg, 1. - ground);
  vec3 premult = max(color - (1. - alpha), 0.);
  fragColor = vec4(premult, alpha) * bulgeFade;

  if (u_grainOverlay > 0.) {
    float grain = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grain = mix(grain, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grain = pow(grain, 1.3);
    float grainV = grain * 2. - 1.;
    float grainStrength = pow((u_grainOverlay <= 1. ? u_grainOverlay : sqrt(u_grainOverlay)) * abs(grainV), .8) * fragColor.a;
    fragColor.rgb = mix(fragColor.rgb, vec3(step(0., grainV)) * fragColor.a, min(1., .35 * grainStrength));
  }
}
`;

export interface LensDistortionUniforms extends ShaderSizingUniforms {
  u_image: HTMLImageElement | string | undefined;
  u_spread: number;
  u_bias: number;
  u_angle: number;
  u_perspective: number;
  u_count: number;
  u_dispersion: number;
  u_dispersionShift: number;
  u_dispersionColor: number;
  u_focusCenter: number;
  u_focusEdges: number;
  u_swirl: number;
  u_noise: number;
  u_noiseFrequency: number;
  u_noiseOffset: number;
  u_lensBulge: number;
  u_lensCircle: number;
  u_grainMixer: number;
  u_grainOverlay: number;
  u_imageX: number;
  u_imageY: number;
}

export interface LensDistortionParams extends ShaderSizingParams, ShaderMotionParams {
  image?: HTMLImageElement | string;
  spread?: number;
  bias?: number;
  angle?: number;
  perspective?: number;
  count?: number;
  dispersion?: number;
  dispersionShift?: number;
  dispersionColor?: number;
  focusCenter?: number;
  focusEdges?: number;
  swirl?: number;
  noise?: number;
  noiseFrequency?: number;
  noiseOffset?: number;
  lensBulge?: number;
  lensCircle?: number;
  grainMixer?: number;
  grainOverlay?: number;
  imageX?: number;
  imageY?: number;
}
