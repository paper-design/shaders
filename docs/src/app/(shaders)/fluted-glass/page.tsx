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
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';
import {
  htmlInputOnly,
  originControls,
  htmlResetFolder,
  imageInputOnly,
  useIsHtmlInCanvasPage,
} from '@/helpers/html-in-canvas-page';
import { HtmlInCanvasDemo } from '@/components/html-in-canvas-demo';
import Example, { params as exampleParams } from './html-in-canvas/example';

const { worldWidth, worldHeight, ...presetDefaults } = flutedGlassPresets[0].params;

const htmlInCanvasDefaults = {
  ...presetDefaults,
  ...exampleParams,
  distortionShape: exampleParams.distortionShape as GlassDistortionShape,
};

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
          scale: { ...levaSlider(flutedGlassDef, 'scale', defaults.scale), order: 200 },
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
          size: { ...levaSlider(flutedGlassDef, 'size', defaults.size), order: 203 },
          highlights: { ...levaSlider(flutedGlassDef, 'highlights', defaults.highlights), order: 204 },
          shadows: { ...levaSlider(flutedGlassDef, 'shadows', defaults.shadows), order: 205 },
          angle: { ...levaSlider(flutedGlassDef, 'angle', defaults.angle, { step: 1, snaps: [0] }), order: 206 },
          distortion: { ...levaSlider(flutedGlassDef, 'distortion', defaults.distortion), order: 207 },
          shift: { ...levaSlider(flutedGlassDef, 'shift', defaults.shift, { snaps: [0] }), order: 208 },
          stretch: { ...levaSlider(flutedGlassDef, 'stretch', defaults.stretch), order: 209 },
          blur: { ...levaSlider(flutedGlassDef, 'blur', defaults.blur), order: 210 },
          edges: { ...levaSlider(flutedGlassDef, 'edges', defaults.edges), order: 211 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { ...levaSlider(flutedGlassDef, 'grainMixer', defaults.grainMixer), order: 212 },
          grainOverlay: { ...levaSlider(flutedGlassDef, 'grainOverlay', defaults.grainOverlay), order: 213 },
        },
        { order: 300 }
      ),
      Margin: folder(
        {
          marginLeft: {
            ...levaSlider(flutedGlassDef, 'marginLeft', defaults.marginLeft, { snaps: [0.5] }),
            order: 214,
          },
          marginRight: {
            ...levaSlider(flutedGlassDef, 'marginRight', defaults.marginRight, { snaps: [0.5] }),
            order: 215,
          },
          marginTop: {
            ...levaSlider(flutedGlassDef, 'marginTop', defaults.marginTop, { snaps: [0.5] }),
            order: 216,
          },
          marginBottom: {
            ...levaSlider(flutedGlassDef, 'marginBottom', defaults.marginBottom, { snaps: [0.5] }),
            order: 217,
          },
        },
        { order: 400 }
      ),
      Image: folder(
        {
          'Upload image': levaImageButton(setImageWithoutStatus),
        },
        { order: 0, ...imageInputOnly }
      ),
      Presets: folder(presets, { order: -1 }),
      Preset: htmlResetFolder(() => setParamsSafe(params, setParams, defaults)),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, flutedGlassDef);
  usePresetHighlight(isHtmlInCanvas ? [{ name: 'Reset', params: defaults }] : flutedGlassPresets, params);
  cleanUpLevaParams(params);

  // Per-side margins override the shared one, so each page passes only the margins it shows
  const { margin, marginLeft, marginRight, marginTop, marginBottom, ...restParams } = params;
  const shaderParams = isHtmlInCanvas
    ? { ...restParams, marginLeft, marginRight, marginTop, marginBottom }
    : { ...restParams, margin };

  if (isHtmlInCanvas) {
    return (
      <HtmlInCanvasDemo
        Example={Example}
        shaderDef={flutedGlassDef}
        currentParams={shaderParams}
        defaultParams={presetDefaults}
      />
    );
  }

  return (
    <>
      <ShaderContainer shaderDef={flutedGlassDef} currentParams={shaderParams}>
        <FlutedGlass onClick={handleClick} {...shaderParams} image={image} />
      </ShaderContainer>

      <div onClick={handleClick} className="mx-auto mt-16 mb-48 w-fit text-base text-current/70 select-none">
        Click to change the sample image
      </div>

      <ShaderDetails shaderDef={flutedGlassDef} currentParams={shaderParams} />
    </>
  );
};

export default FlutedGlassWithControls;
