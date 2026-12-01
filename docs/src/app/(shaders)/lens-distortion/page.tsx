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
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';
import { htmlResetFolder, imageInputOnly, useIsHtmlInCanvasPage } from '@/helpers/html-in-canvas-page';
import { HtmlInCanvasDemo } from '@/components/html-in-canvas-demo';
import Example, { params as exampleParams } from './html-in-canvas/example';

const { worldWidth, worldHeight, ...presetDefaults } = lensDistortionPresets[0].params;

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

const LensDistortionWithControls = () => {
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
      lensDistortionPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
    return {
      Parameters: folder(
        {
          scale: { ...levaSlider(lensDistortionDef, 'scale', defaults.scale), order: 200, ...imageInputOnly },
          spread: { ...levaSlider(lensDistortionDef, 'spread', defaults.spread), order: 201 },
          bias: { ...levaSlider(lensDistortionDef, 'bias', defaults.bias, { snaps: [0] }), order: 202 },
          angle: { ...levaSlider(lensDistortionDef, 'angle', defaults.angle, { step: 1, snaps: [0] }), order: 203 },
          perspective: { ...levaSlider(lensDistortionDef, 'perspective', defaults.perspective), order: 204 },
          count: { ...levaSlider(lensDistortionDef, 'count', defaults.count), order: 205 },
          dispersion: { ...levaSlider(lensDistortionDef, 'dispersion', defaults.dispersion), order: 206 },
          dispersionShift: {
            ...levaSlider(lensDistortionDef, 'dispersionShift', defaults.dispersionShift, { snaps: [0] }),
            order: 207,
          },
          dispersionColor: {
            ...levaSlider(lensDistortionDef, 'dispersionColor', defaults.dispersionColor),
            order: 208,
          },
          focusCenter: { ...levaSlider(lensDistortionDef, 'focusCenter', defaults.focusCenter), order: 209 },
          focusEdges: { ...levaSlider(lensDistortionDef, 'focusEdges', defaults.focusEdges), order: 210 },
          swirl: { ...levaSlider(lensDistortionDef, 'swirl', defaults.swirl, { snaps: [0] }), order: 211 },
          noise: { ...levaSlider(lensDistortionDef, 'noise', defaults.noise), order: 212 },
          noiseFrequency: {
            ...levaSlider(lensDistortionDef, 'noiseFrequency', defaults.noiseFrequency),
            order: 213,
          },
          noiseOffset: { ...levaSlider(lensDistortionDef, 'noiseOffset', defaults.noiseOffset), order: 214 },
          lensBulge: { ...levaSlider(lensDistortionDef, 'lensBulge', defaults.lensBulge, { snaps: [0] }), order: 215 },
          lensCircle: { ...levaSlider(lensDistortionDef, 'lensCircle', defaults.lensCircle), order: 216 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { ...levaSlider(lensDistortionDef, 'grainMixer', defaults.grainMixer), order: 217 },
          grainOverlay: { ...levaSlider(lensDistortionDef, 'grainOverlay', defaults.grainOverlay), order: 218 },
        },
        { order: 300 }
      ),
      Image: folder(
        {
          'Upload image': levaImageButton(setImageWithoutStatus),
        },
        { order: 0, ...imageInputOnly }
      ),
      ImageOptions: folder(
        {
          fit: { value: defaults.fit, options: ['contain', 'cover'] as ShaderFit[], order: 200, ...imageInputOnly },
          imageX: { ...levaSlider(lensDistortionDef, 'imageX', defaults.imageX, { snaps: [0] }), order: 201 },
          imageY: { ...levaSlider(lensDistortionDef, 'imageY', defaults.imageY, { snaps: [0] }), order: 202 },
        },
        { order: 1 }
      ),
      Presets: folder(presets, { order: -1, ...imageInputOnly }),
      Preset: htmlResetFolder(() => setParamsSafe(params, setParams, defaults)),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, lensDistortionDef);
  usePresetHighlight(isHtmlInCanvas ? [{ name: 'Reset', params: defaults }] : lensDistortionPresets, params);
  cleanUpLevaParams(params);

  if (isHtmlInCanvas) {
    return (
      <HtmlInCanvasDemo
        Example={Example}
        shaderDef={lensDistortionDef}
        currentParams={params}
        defaultParams={presetDefaults}
        showHtmlProps={false}
      />
    );
  }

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
