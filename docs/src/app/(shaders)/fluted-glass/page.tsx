'use client';

import { FlutedGlass, flutedGlassPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { GlassGridShape, GlassGridShapes, GlassDistortionShape, GlassDistortionShapes } from '@paper-design/shaders';
import { ShaderFit } from '@paper-design/shaders';
import { levaImageButton } from '@/helpers/leva-image-button';
import { useState, useEffect, useCallback } from 'react';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { flutedGlassDef } from '@/shader-defs/fluted-glass-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = flutedGlassPresets[0].params;

const imageFiles = [
  '001.webp',
  '002.webp',
  '003.webp',
  '004.webp',
  '005.webp',
  '006.webp',
  '007.webp',
  '008.webp',
  '009.webp',
  '0010.webp',
  '0011.webp',
  '0012.webp',
  '0013.webp',
  '0014.webp',
  '0015.webp',
  '0016.webp',
  '0017.webp',
  '0018.webp',
] as const;

const FlutedGlassWithControls = () => {
  const [imageIdx, setImageIdx] = useState(-1);
  const [image, setImage] = useState<HTMLImageElement | string>('/images/image-filters/0018.webp');

  useEffect(() => {
    if (imageIdx >= 0) {
      const name = imageFiles[imageIdx];
      const img = new Image();
      img.src = `/images/image-filters/${name}`;
      img.onload = () => setImage(img);
    }
  }, [imageIdx]);

  const handleClick = useCallback(() => {
    setImageIdx((prev) => (prev + 1) % imageFiles.length);
  }, []);

  const setImageWithoutStatus = useCallback((img?: HTMLImageElement) => {
    setImage(img ?? '');
    setImageIdx(-1);
  }, []);

  const [params, setParams] = useControls(() => {
    const presets = Object.fromEntries(
      flutedGlassPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
    return {
      Colors: folder(
        {
          colorBack: { value: toHsla(defaults.colorBack), order: 100 },
          colorShadow: { value: toHsla(defaults.colorShadow), order: 101 },
          colorHighlight: { value: toHsla(defaults.colorHighlight), order: 102 },
        },
        { order: 100 }
      ),
      Parameters: folder(
        {
          scale: { value: defaults.scale, ...levaRange(flutedGlassDef, 'scale'), order: 200 },
          shape: {
            value: defaults.shape,
            options: Object.keys(GlassGridShapes) as GlassGridShape[],
            order: 201,
          },
          distortionShape: {
            value: defaults.distortionShape,
            options: Object.keys(GlassDistortionShapes) as GlassDistortionShape[],
            order: 202,
          },
          size: { value: defaults.size, ...levaRange(flutedGlassDef, 'size'), order: 203 },
          highlights: { value: defaults.highlights, ...levaRange(flutedGlassDef, 'highlights'), order: 204 },
          shadows: { value: defaults.shadows, ...levaRange(flutedGlassDef, 'shadows'), order: 205 },
          angle: { value: defaults.angle, ...levaRange(flutedGlassDef, 'angle', 1), order: 206 },
          distortion: { value: defaults.distortion, ...levaRange(flutedGlassDef, 'distortion'), order: 207 },
          shift: { value: defaults.shift, ...levaRange(flutedGlassDef, 'shift'), order: 208 },
          stretch: { value: defaults.stretch, ...levaRange(flutedGlassDef, 'stretch'), order: 209 },
          blur: { value: defaults.blur, ...levaRange(flutedGlassDef, 'blur'), order: 210 },
          edges: { value: defaults.edges, ...levaRange(flutedGlassDef, 'edges'), order: 211 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { value: defaults.grainMixer, ...levaRange(flutedGlassDef, 'grainMixer'), order: 212 },
          grainOverlay: { value: defaults.grainOverlay, ...levaRange(flutedGlassDef, 'grainOverlay'), order: 213 },
        },
        { order: 300 }
      ),
      Margin: folder(
        {
          marginLeft: { value: defaults.marginLeft, ...levaRange(flutedGlassDef, 'marginLeft'), order: 214 },
          marginRight: { value: defaults.marginRight, ...levaRange(flutedGlassDef, 'marginRight'), order: 215 },
          marginTop: { value: defaults.marginTop, ...levaRange(flutedGlassDef, 'marginTop'), order: 216 },
          marginBottom: { value: defaults.marginBottom, ...levaRange(flutedGlassDef, 'marginBottom'), order: 217 },
        },
        { order: 400 }
      ),
      Image: folder(
        {
          'Upload image': levaImageButton(setImageWithoutStatus),
        },
        { order: 0 }
      ),
      ImageOptions: folder(
        {
          fit: { value: defaults.fit, options: ['contain', 'cover'] as ShaderFit[], order: 200 },
        },
        { order: 1 }
      ),
      Presets: folder(presets, { order: -1 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, flutedGlassDef);
  usePresetHighlight(flutedGlassPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={flutedGlassDef} currentParams={params}>
        <FlutedGlass onClick={handleClick} {...params} image={image} />
      </ShaderContainer>

      <div onClick={handleClick} className="mx-auto mt-16 mb-48 w-fit text-base text-current/70 select-none">
        Click to change the sample image
      </div>

      <ShaderDetails shaderDef={flutedGlassDef} currentParams={params} />
    </>
  );
};

export default FlutedGlassWithControls;
