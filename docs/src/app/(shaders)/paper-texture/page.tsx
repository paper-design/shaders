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
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';
import { originControls, htmlResetFolder, imageInputOnly, useIsHtmlInCanvasPage } from '@/helpers/html-in-canvas-page';
import { HtmlInCanvasDemo } from '@/components/html-in-canvas-demo';
import Example, { params as exampleParams } from './html-in-canvas/example';

const { worldWidth, worldHeight, ...presetDefaults } = paperTexturePresets[0].params;

const htmlInCanvasDefaults = { ...presetDefaults, ...exampleParams };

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
  const isHtmlInCanvas = useIsHtmlInCanvasPage();
  const defaults = isHtmlInCanvas ? htmlInCanvasDefaults : presetDefaults;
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
          scale: { ...levaSlider(paperTextureDef, 'scale', defaults.scale), order: 200, ...imageInputOnly },
          ...originControls(defaults, 200.1),
          seed: { ...levaSlider(paperTextureDef, 'seed', defaults.seed, { step: 1 }), order: 201 },
          angle: { ...levaSlider(paperTextureDef, 'angle', defaults.angle, { step: 1, snaps: [0] }), order: 202 },
          roughness: { ...levaSlider(paperTextureDef, 'roughness', defaults.roughness), order: 203 },
          roughnessSize: { ...levaSlider(paperTextureDef, 'roughnessSize', defaults.roughnessSize), order: 204 },
          roughnessRows: { ...levaSlider(paperTextureDef, 'roughnessRows', defaults.roughnessRows), order: 205 },
          fiber: { ...levaSlider(paperTextureDef, 'fiber', defaults.fiber), order: 206 },
          fiberSize: { ...levaSlider(paperTextureDef, 'fiberSize', defaults.fiberSize), order: 207 },
          drops: { ...levaSlider(paperTextureDef, 'drops', defaults.drops), order: 208 },
        },
        { order: 200 }
      ),
      Folds: folder(
        {
          folds: { ...levaSlider(paperTextureDef, 'folds', defaults.folds), order: 209 },
          foldSizeX: { ...levaSlider(paperTextureDef, 'foldSizeX', defaults.foldSizeX), order: 210 },
          foldSizeY: { ...levaSlider(paperTextureDef, 'foldSizeY', defaults.foldSizeY), order: 211 },
          foldOffsetX: {
            ...levaSlider(paperTextureDef, 'foldOffsetX', defaults.foldOffsetX, { snaps: [0.5] }),
            order: 212,
          },
          foldOffsetY: {
            ...levaSlider(paperTextureDef, 'foldOffsetY', defaults.foldOffsetY, { snaps: [0.5] }),
            order: 213,
          },
        },
        { order: 300 }
      ),
      Wrinkles: folder(
        {
          wrinkles: { ...levaSlider(paperTextureDef, 'wrinkles', defaults.wrinkles), order: 214 },
          wrinkleSize: { ...levaSlider(paperTextureDef, 'wrinkleSize', defaults.wrinkleSize), order: 215 },
        },
        { order: 400 }
      ),
      Crumples: folder(
        {
          crumples: { ...levaSlider(paperTextureDef, 'crumples', defaults.crumples), order: 216 },
          crumpleCount: {
            ...levaSlider(paperTextureDef, 'crumpleCount', defaults.crumpleCount),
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
        { order: 0, ...imageInputOnly }
      ),
      ImageOptions: folder(
        {
          fit: { value: defaults.fit, options: ['contain', 'cover'] as ShaderFit[], order: 200, ...imageInputOnly },
          clip: { value: defaults.clip, order: 201 },
          distortion: { ...levaSlider(paperTextureDef, 'distortion', defaults.distortion, { snaps: [0] }), order: 202 },
          blending: { ...levaSlider(paperTextureDef, 'blending', defaults.blending), order: 203 },
        },
        { order: 1 }
      ),
      Presets: folder(presets, { order: -1, ...imageInputOnly }),
      Preset: htmlResetFolder(() => setParamsSafe(params, setParams, defaults)),
    };
  }, [image]);

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, paperTextureDef);
  usePresetHighlight(isHtmlInCanvas ? [{ name: 'Reset', params: defaults }] : paperTexturePresets, params);
  cleanUpLevaParams(params);

  if (isHtmlInCanvas) {
    return (
      <HtmlInCanvasDemo
        Example={Example}
        fitsContent
        shaderDef={paperTextureDef}
        currentParams={params}
        defaultParams={presetDefaults}
      />
    );
  }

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
