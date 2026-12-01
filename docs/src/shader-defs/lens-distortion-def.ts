import { lensDistortionPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { staticImageCommonParams } from './common-param-def';

const defaultParams = lensDistortionPresets[0].params;

export const lensDistortionDef: ShaderDef = {
  name: 'Lens Distortion',
  hasHtmlInCanvasPage: true,
  description:
    'Lens Distortion image filter separates an image into shifting color layers (recreating the chromatic aberration of a lens) and warps the image geometry itself, curving it outward or inward like barrel and pincushion distortion.',
  params: [
    {
      name: 'image',
      type: 'HTMLImageElement | string',
      description: 'Image to use for the effect',
    },
    {
      name: 'imageX',
      type: 'number',
      recommendedRange: [-1, 1],
      defaultValue: defaultParams.imageX,
      description: 'Pans the image horizontally behind the effect without moving the effect (0 = centered)',
    },
    {
      name: 'imageY',
      type: 'number',
      recommendedRange: [-1, 1],
      defaultValue: defaultParams.imageY,
      description: 'Pans the image vertically behind the effect without moving the effect (0 = centered)',
    },
    {
      name: 'spread',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.spread,
      description:
        'Color split strength, how far the layers are pushed apart; the master control for chromatic aberration: at 0 there is no split and other color controls do nothing',
    },
    {
      name: 'bias',
      type: 'number',
      recommendedRange: [-1, 1],
      defaultValue: defaultParams.bias,
      description:
        'Color distribution along the spread: 0 = even, toward ±1 = bunched at one end of the fan and spread out at the other (needs spread > 0, count > 2)',
    },
    {
      name: 'angle',
      type: 'number',
      recommendedRange: [-360, 360],
      defaultValue: defaultParams.angle,
      description: 'Angle of the color spread in degrees (needs spread > 0, perspective < 1)',
    },
    {
      name: 'perspective',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.perspective,
      description:
        'Spread direction: 0 = straight line along angle, 1 = radial burst from the center (needs spread > 0)',
    },
    {
      name: 'count',
      type: 'number',
      min: 2,
      max: 50,
      step: 1,
      defaultValue: defaultParams.count,
      description:
        'Number of color layers in the spread: more blend into a blur, fewer stay as separate ghost copies (needs spread > 0)',
    },
    {
      name: 'dispersion',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.dispersion,
      description:
        'Color dispersion: 1 = each layer gets its own spectrum color for a chromatic aberration look, 0 = all layers keep the image color for a plain blur (needs spread > 0)',
    },
    {
      name: 'dispersionShift',
      type: 'number',
      recommendedRange: [-1, 1],
      defaultValue: defaultParams.dispersionShift,
      description:
        'Where dispersion applies: 0 = whole image, -1 = soft circular center zone only, 1 = edges only (needs spread > 0, dispersion > 0)',
    },
    {
      name: 'dispersionColor',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.dispersionColor,
      description: 'Rotates the colors around the hue wheel, 0 to 1 for a full turn (needs spread > 0, dispersion > 0)',
    },
    {
      name: 'focusCenter',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.focusCenter,
      description:
        'Reduces the spread in a circular center zone: 0 = full spread, higher = layers move closer, creating a focus illusion (needs spread > 0)',
    },
    {
      name: 'focusEdges',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.focusEdges,
      description:
        'Reduces the spread along the image edges: 0 = full spread, 1 = original image at the edges whatever the spread (needs spread > 0)',
    },
    {
      name: 'swirl',
      type: 'number',
      recommendedRange: [-1, 1],
      defaultValue: defaultParams.swirl,
      description:
        'Bends the spread around the image center so layers trail along circles like a vortex; each layer rotates by an angle growing along the spread, fading out beyond the inscribed circle (needs spread > 0)',
    },
    {
      name: 'noise',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.noise,
      description: 'Noise distortion over the spread direction within the spread distance (needs spread > 0)',
    },
    {
      name: 'noiseFrequency',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.noiseFrequency,
      description: 'Noise frequency (scale), higher value gives more detailed distortion (needs spread > 0, noise > 0)',
    },
    {
      name: 'noiseOffset',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.noiseOffset,
      description: 'Moves the noise diagonally; works as a seed for a different scatter (needs spread > 0, noise > 0)',
    },
    {
      name: 'lensBulge',
      type: 'number',
      recommendedRange: [-1, 1],
      defaultValue: defaultParams.lensBulge,
      description:
        'Lens warp of the image geometry, applied before the color spread: 0 = flat, positive = fisheye bulge, negative = pincushion; strong positive values fade the corners',
    },
    {
      name: 'lensCircle',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.lensCircle,
      description:
        'Squeezes pixels outside the circle inward: 0 = off, 1 = exact circular image at any lensBulge; near the rim it also makes the spread radial and damps it, keeping the edge clean',
    },
    {
      name: 'grainMixer',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.grainMixer,
      description:
        'Scatters the spread with grain noise, breaking up the edges of the colored layers (needs spread > 0)',
    },
    {
      name: 'grainOverlay',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.grainOverlay,
      description: 'Post-processing b/w grain overlay',
    },
    ...staticImageCommonParams.map((p): typeof p => (p.name === 'scale' ? { ...p, recommendedRange: [0.1, 4] } : p)),
  ],
};
