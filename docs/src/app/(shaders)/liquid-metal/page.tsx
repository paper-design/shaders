'use client';

import { LiquidMetal, liquidMetalPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { LiquidMetalShapes, LiquidMetalShape } from '@paper-design/shaders';
import { ShaderFit } from '@paper-design/shaders';
import { levaDeleteImageButton, levaImageButton } from '@/helpers/leva-image-button';
import { useState, Suspense } from 'react';
import { ShaderDetails } from '@/components/shader-details';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';
import { liquidMetalDef } from '@/shader-defs/liquid-metal-def';
import { levaSlider } from '@/helpers/leva-slider';
import { toHsla } from '@/helpers/color-utils';

// Override just for the docs, we keep it transparent in the preset
// liquidMetalPresets[0].params.colorBack = '#000000';

const { worldWidth, worldHeight, ...defaults } = liquidMetalPresets[0].params;

const LiquidMetalWithControls = () => {
  const [image, setImage] = useState<HTMLImageElement | string>('');

  const [params, setParams] = useControls(() => {
    const presets = Object.fromEntries(
      liquidMetalPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
    return {
      Colors: folder(
        {
          colorBack: { value: toHsla(defaults.colorBack), order: 100 },
          colorTint: { value: toHsla(defaults.colorTint), order: 101 },
        },
        { order: 100 }
      ),
      Parameters: folder(
        {
          speed: { ...levaSlider(liquidMetalDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(liquidMetalDef, 'scale', defaults.scale), order: 201 },
          repetition: { ...levaSlider(liquidMetalDef, 'repetition', defaults.repetition), order: 202 },
          contour: { ...levaSlider(liquidMetalDef, 'contour', defaults.contour), order: 203 },
          distortion: { ...levaSlider(liquidMetalDef, 'distortion', defaults.distortion), order: 204 },
          softness: { ...levaSlider(liquidMetalDef, 'softness', defaults.softness), order: 205 },
          angle: { ...levaSlider(liquidMetalDef, 'angle', defaults.angle, { step: 1, snaps: [0] }), order: 206 },
          shiftRed: { ...levaSlider(liquidMetalDef, 'shiftRed', defaults.shiftRed, { snaps: [0] }), order: 207 },
          shiftBlue: { ...levaSlider(liquidMetalDef, 'shiftBlue', defaults.shiftBlue, { snaps: [0] }), order: 208 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: {
            ...levaSlider(liquidMetalDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }),
            order: 209,
          },
          offsetX: { ...levaSlider(liquidMetalDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 210 },
          offsetY: { ...levaSlider(liquidMetalDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 211 },
        },
        { order: 300 }
      ),
      Image: folder({
        'Upload image': levaImageButton((img?: HTMLImageElement) => setImage(img ?? '')),
        ...(image && { 'Delete image': levaDeleteImageButton(() => setImage('')) }),
      }),
      ImageOptions: folder(
        {
          shape: {
            value: defaults.shape,
            options: Object.keys(LiquidMetalShapes) as LiquidMetalShape[],
            order: 200,
            disabled: Boolean(image),
          },
          fit: { value: defaults.fit, options: ['contain', 'cover'] as ShaderFit[], order: 201 },
        },
        { order: 1 }
      ),
      Presets: folder(presets, { order: -1 }),
    };
  }, [image]);

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, liquidMetalDef);
  usePresetHighlight(liquidMetalPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={liquidMetalDef} currentParams={params}>
        <Suspense fallback={null}>
          <LiquidMetal {...params} image={image} suspendWhenProcessingImage />
        </Suspense>
      </ShaderContainer>
      <ShaderDetails shaderDef={liquidMetalDef} currentParams={params} codeSampleImageName="images/logos/diamond.svg" />
    </>
  );
};

export default LiquidMetalWithControls;
