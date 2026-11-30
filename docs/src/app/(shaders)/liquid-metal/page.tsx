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
          speed: { value: defaults.speed, min: 0, max: 5, step: 0.01, order: 200 },
          scale: { value: defaults.scale, min: 0.01, max: 4, step: 0.01, order: 201 },
          repetition: { value: defaults.repetition, min: 1, max: 10, step: 0.01, order: 202 },
          contour: { value: defaults.contour, min: 0, max: 1, step: 0.01, order: 203 },
          distortion: { value: defaults.distortion, min: 0, max: 1, step: 0.01, order: 204 },
          softness: { value: defaults.softness, min: 0, max: 1, step: 0.01, order: 205 },
          angle: { value: defaults.angle, min: -360, max: 360, step: 1, order: 206 },
          shiftRed: { value: defaults.shiftRed, min: -1, max: 1, step: 0.01, order: 207 },
          shiftBlue: { value: defaults.shiftBlue, min: -1, max: 1, step: 0.01, order: 208 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, min: -360, max: 360, step: 1, order: 209 },
          offsetX: { value: defaults.offsetX, min: -1, max: 1, step: 0.01, order: 210 },
          offsetY: { value: defaults.offsetY, min: -1, max: 1, step: 0.01, order: 211 },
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
