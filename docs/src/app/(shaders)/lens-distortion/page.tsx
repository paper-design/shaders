'use client';

import { LensDistortion, lensDistortionPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { ShaderFit } from '@paper-design/shaders';
import { levaImageButton } from '@/helpers/leva-image-button';
import { useState, useEffect, useCallback } from 'react';
import { ShaderDetails } from '@/components/shader-details';
import { lensDistortionDef } from '@/shader-defs/lens-distortion-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = lensDistortionPresets[0].params;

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

const LensDistortionWithControls = () => {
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
      lensDistortionPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
    return {
      Parameters: folder(
        {
          scale: { value: defaults.scale, ...levaRange(lensDistortionDef, 'scale'), order: 200 },
          spread: { value: defaults.spread, ...levaRange(lensDistortionDef, 'spread'), order: 201 },
          bias: { value: defaults.bias, ...levaRange(lensDistortionDef, 'bias'), order: 202 },
          angle: { value: defaults.angle, ...levaRange(lensDistortionDef, 'angle', 1), order: 203 },
          perspective: { value: defaults.perspective, ...levaRange(lensDistortionDef, 'perspective'), order: 204 },
          count: { value: defaults.count, ...levaRange(lensDistortionDef, 'count'), order: 205 },
          dispersion: { value: defaults.dispersion, ...levaRange(lensDistortionDef, 'dispersion'), order: 206 },
          dispersionShift: {
            value: defaults.dispersionShift,
            ...levaRange(lensDistortionDef, 'dispersionShift'),
            order: 207,
          },
          dispersionColor: {
            value: defaults.dispersionColor,
            ...levaRange(lensDistortionDef, 'dispersionColor'),
            order: 208,
          },
          focusCenter: { value: defaults.focusCenter, ...levaRange(lensDistortionDef, 'focusCenter'), order: 209 },
          focusEdges: { value: defaults.focusEdges, ...levaRange(lensDistortionDef, 'focusEdges'), order: 210 },
          swirl: { value: defaults.swirl, ...levaRange(lensDistortionDef, 'swirl'), order: 211 },
          noise: { value: defaults.noise, ...levaRange(lensDistortionDef, 'noise'), order: 212 },
          noiseFrequency: {
            value: defaults.noiseFrequency,
            ...levaRange(lensDistortionDef, 'noiseFrequency'),
            order: 213,
          },
          noiseOffset: { value: defaults.noiseOffset, ...levaRange(lensDistortionDef, 'noiseOffset'), order: 214 },
          lensBulge: { value: defaults.lensBulge, ...levaRange(lensDistortionDef, 'lensBulge'), order: 215 },
          lensCircle: { value: defaults.lensCircle, ...levaRange(lensDistortionDef, 'lensCircle'), order: 216 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { value: defaults.grainMixer, ...levaRange(lensDistortionDef, 'grainMixer'), order: 217 },
          grainOverlay: { value: defaults.grainOverlay, ...levaRange(lensDistortionDef, 'grainOverlay'), order: 218 },
        },
        { order: 300 }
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
          imageX: { value: defaults.imageX, ...levaRange(lensDistortionDef, 'imageX'), order: 201 },
          imageY: { value: defaults.imageY, ...levaRange(lensDistortionDef, 'imageY'), order: 202 },
        },
        { order: 1 }
      ),
      Presets: folder(presets, { order: -1 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, lensDistortionDef);
  usePresetHighlight(lensDistortionPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={lensDistortionDef} currentParams={params}>
        <LensDistortion onClick={handleClick} {...params} image={image} />
      </ShaderContainer>
      <div onClick={handleClick} className="mx-auto mt-16 mb-48 w-fit text-base text-current/70 select-none">
        Click to change the sample image
      </div>
      <ShaderDetails shaderDef={lensDistortionDef} currentParams={params} />
    </>
  );
};

export default LensDistortionWithControls;
