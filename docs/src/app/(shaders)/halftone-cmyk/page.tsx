'use client';

import { HalftoneCmyk, halftoneCmykPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { HalftoneCmykType, HalftoneCmykTypes, ShaderFit } from '@paper-design/shaders';
import { levaImageButton } from '@/helpers/leva-image-button';
import { useState, useEffect, useCallback } from 'react';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { halftoneCmykDef } from '@/shader-defs/halftone-cmyk-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = halftoneCmykPresets[0].params;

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

const HalftoneCmykWithControls = () => {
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
      halftoneCmykPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
    return {
      Colors: folder(
        {
          colorBack: { value: toHsla(defaults.colorBack), order: 100 },
          colorC: { value: toHsla(defaults.colorC), order: 101 },
          colorM: { value: toHsla(defaults.colorM), order: 102 },
          colorY: { value: toHsla(defaults.colorY), order: 103 },
          colorK: { value: toHsla(defaults.colorK), order: 104 },
        },
        { order: 100 }
      ),
      Parameters: folder(
        {
          scale: { value: defaults.scale, ...levaRange(halftoneCmykDef, 'scale'), order: 200 },
          type: {
            value: defaults.type,
            options: Object.keys(HalftoneCmykTypes) as HalftoneCmykType[],
            order: 201,
          },
          size: { value: defaults.size, ...levaRange(halftoneCmykDef, 'size'), order: 202 },
          gridNoise: { value: defaults.gridNoise, ...levaRange(halftoneCmykDef, 'gridNoise'), order: 203 },
          softness: { value: defaults.softness, ...levaRange(halftoneCmykDef, 'softness'), order: 204 },
          contrast: { value: defaults.contrast, ...levaRange(halftoneCmykDef, 'contrast'), order: 205 },
        },
        { order: 200 }
      ),
      Gain: folder(
        {
          gainC: { value: defaults.gainC, ...levaRange(halftoneCmykDef, 'gainC'), order: 206 },
          gainM: { value: defaults.gainM, ...levaRange(halftoneCmykDef, 'gainM'), order: 207 },
          gainY: { value: defaults.gainY, ...levaRange(halftoneCmykDef, 'gainY'), order: 208 },
          gainK: { value: defaults.gainK, ...levaRange(halftoneCmykDef, 'gainK'), order: 209 },
        },
        { order: 300 }
      ),
      Flood: folder(
        {
          floodC: { value: defaults.floodC, ...levaRange(halftoneCmykDef, 'floodC'), order: 210 },
          floodM: { value: defaults.floodM, ...levaRange(halftoneCmykDef, 'floodM'), order: 211 },
          floodY: { value: defaults.floodY, ...levaRange(halftoneCmykDef, 'floodY'), order: 212 },
          floodK: { value: defaults.floodK, ...levaRange(halftoneCmykDef, 'floodK'), order: 213 },
        },
        { order: 400 }
      ),
      Grain: folder(
        {
          grainMixer: { value: defaults.grainMixer, ...levaRange(halftoneCmykDef, 'grainMixer'), order: 214 },
          grainOverlay: { value: defaults.grainOverlay, ...levaRange(halftoneCmykDef, 'grainOverlay'), order: 215 },
          grainSize: { value: defaults.grainSize, ...levaRange(halftoneCmykDef, 'grainSize'), order: 216 },
        },
        { order: 500 }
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
  useUrlParams(params, setParams, halftoneCmykDef);
  usePresetHighlight(halftoneCmykPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={halftoneCmykDef} currentParams={params}>
        <HalftoneCmyk onClick={handleClick} {...params} image={image} />
      </ShaderContainer>
      <div onClick={handleClick} className="mx-auto mt-16 mb-48 w-fit text-base text-current/70 select-none">
        Click to change the sample image
      </div>
      <ShaderDetails shaderDef={halftoneCmykDef} currentParams={params} />
    </>
  );
};

export default HalftoneCmykWithControls;
