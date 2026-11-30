'use client';

import { PaperTexture, paperTexturePresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { ShaderFit } from '@paper-design/shaders';
import { levaImageButton, levaDeleteImageButton } from '@/helpers/leva-image-button';
import { useState, useEffect, useCallback } from 'react';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { paperTextureDef } from '@/shader-defs/paper-texture-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = paperTexturePresets[0].params;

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

const PaperTextureWithControls = () => {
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
      paperTexturePresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
    return {
      Colors: folder(
        {
          colorBack: { value: toHsla(defaults.colorBack), order: 100 },
          colorPaper: { value: toHsla(defaults.colorPaper), order: 101 },
          colorShadow: { value: toHsla(defaults.colorShadow), order: 102 },
        },
        { order: 100 }
      ),
      Parameters: folder(
        {
          scale: { value: defaults.scale, ...levaRange(paperTextureDef, 'scale'), order: 200 },
          seed: { value: defaults.seed, ...levaRange(paperTextureDef, 'seed', 1), order: 201 },
          angle: { value: defaults.angle, ...levaRange(paperTextureDef, 'angle', 1), order: 202 },
          roughness: { value: defaults.roughness, ...levaRange(paperTextureDef, 'roughness'), order: 203 },
          roughnessSize: { value: defaults.roughnessSize, ...levaRange(paperTextureDef, 'roughnessSize'), order: 204 },
          roughnessRows: { value: defaults.roughnessRows, ...levaRange(paperTextureDef, 'roughnessRows'), order: 205 },
          fiber: { value: defaults.fiber, ...levaRange(paperTextureDef, 'fiber'), order: 206 },
          fiberSize: { value: defaults.fiberSize, ...levaRange(paperTextureDef, 'fiberSize'), order: 207 },
          drops: { value: defaults.drops, ...levaRange(paperTextureDef, 'drops'), order: 208 },
        },
        { order: 200 }
      ),
      Folds: folder(
        {
          folds: { value: defaults.folds, ...levaRange(paperTextureDef, 'folds'), order: 209 },
          foldSizeX: { value: defaults.foldSizeX, ...levaRange(paperTextureDef, 'foldSizeX'), order: 210 },
          foldSizeY: { value: defaults.foldSizeY, ...levaRange(paperTextureDef, 'foldSizeY'), order: 211 },
          foldOffsetX: { value: defaults.foldOffsetX, ...levaRange(paperTextureDef, 'foldOffsetX'), order: 212 },
          foldOffsetY: { value: defaults.foldOffsetY, ...levaRange(paperTextureDef, 'foldOffsetY'), order: 213 },
        },
        { order: 300 }
      ),
      Wrinkles: folder(
        {
          wrinkles: { value: defaults.wrinkles, ...levaRange(paperTextureDef, 'wrinkles'), order: 214 },
          wrinkleSize: { value: defaults.wrinkleSize, ...levaRange(paperTextureDef, 'wrinkleSize'), order: 215 },
        },
        { order: 400 }
      ),
      Crumples: folder(
        {
          crumples: { value: defaults.crumples, ...levaRange(paperTextureDef, 'crumples'), order: 216 },
          crumpleCount: {
            value: defaults.crumpleCount,
            ...levaRange(paperTextureDef, 'crumpleCount'),
            order: 217,
          },
        },
        { order: 500 }
      ),
      Image: folder(
        {
          'Upload image': levaImageButton(setImageWithoutStatus),
          ...(image && { 'Delete image': levaDeleteImageButton(() => setImage('')) }),
        },
        { order: 0 }
      ),
      ImageOptions: folder(
        {
          fit: { value: defaults.fit, options: ['contain', 'cover'] as ShaderFit[], order: 200 },
          clip: { value: defaults.clip, order: 201 },
          distortion: { value: defaults.distortion, ...levaRange(paperTextureDef, 'distortion'), order: 202 },
          blending: { value: defaults.blending, ...levaRange(paperTextureDef, 'blending'), order: 203 },
        },
        { order: 1 }
      ),
      Presets: folder(presets, { order: -1 }),
    };
  }, [image]);

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, paperTextureDef);
  usePresetHighlight(paperTexturePresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={paperTextureDef} currentParams={params}>
        <PaperTexture onClick={handleClick} {...params} image={image} />
      </ShaderContainer>
      <div onClick={handleClick} className="mx-auto mt-16 mb-48 w-fit text-base text-current/70 select-none">
        Click to change the sample image
      </div>
      <ShaderDetails shaderDef={paperTextureDef} currentParams={params} />
    </>
  );
};

export default PaperTextureWithControls;
