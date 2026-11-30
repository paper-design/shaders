'use client';

import { LensDistortion, lensDistortionPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { ShaderFit, lensDistortionMeta } from '@paper-design/shaders';
import { levaImageButton } from '@/helpers/leva-image-button';
import { useState, useEffect, useCallback } from 'react';
import { ShaderDetails } from '@/components/shader-details';
import { lensDistortionDef } from '@/shader-defs/lens-distortion-def';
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
          scale: { value: defaults.scale, min: 0.1, max: 4, step: 0.01, order: 200 },
          spread: { value: defaults.spread, min: 0, max: 1, step: 0.01, order: 201 },
          bias: { value: defaults.bias, min: -1, max: 1, step: 0.01, order: 202 },
          angle: { value: defaults.angle, min: -360, max: 360, step: 1, order: 203 },
          perspective: { value: defaults.perspective, min: 0, max: 1, step: 0.01, order: 204 },
          count: { value: defaults.count, min: 2, max: lensDistortionMeta.maxSamples, step: 1, order: 205 },
          dispersion: { value: defaults.dispersion, min: 0, max: 1, step: 0.01, order: 206 },
          dispersionShift: { value: defaults.dispersionShift, min: -1, max: 1, step: 0.01, order: 207 },
          dispersionColor: { value: defaults.dispersionColor, min: 0, max: 1, step: 0.01, order: 208 },
          focusCenter: { value: defaults.focusCenter, min: 0, max: 1, step: 0.01, order: 209 },
          focusEdges: { value: defaults.focusEdges, min: 0, max: 1, step: 0.01, order: 210 },
          swirl: { value: defaults.swirl, min: -1, max: 1, step: 0.01, order: 211 },
          noise: { value: defaults.noise, min: 0, max: 1, step: 0.01, order: 212 },
          noiseFrequency: { value: defaults.noiseFrequency, min: 0, max: 1, step: 0.01, order: 213 },
          noiseOffset: { value: defaults.noiseOffset, min: 0, max: 1, step: 0.01, order: 214 },
          lensBulge: { value: defaults.lensBulge, min: -1, max: 1, step: 0.01, order: 215 },
          lensCircle: { value: defaults.lensCircle, min: 0, max: 1, step: 0.01, order: 216 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { value: defaults.grainMixer, min: 0, max: 1, step: 0.01, order: 217 },
          grainOverlay: { value: defaults.grainOverlay, min: 0, max: 1, step: 0.01, order: 218 },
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
          imageX: { value: defaults.imageX, min: -1, max: 1, step: 0.01, order: 201 },
          imageY: { value: defaults.imageY, min: -1, max: 1, step: 0.01, order: 202 },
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
