'use client';

import { DotGrid, dotGridPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { DotGridShape, DotGridShapes } from '@paper-design/shaders';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { dotGridDef } from '@/shader-defs/dot-grid-def';
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = dotGridPresets[0].params;

const DotGridWithControls = () => {
  const [params, setParams] = useControls(() => {
    return {
      Colors: folder(
        {
          colorBack: { value: toHsla(defaults.colorBack), order: 100 },
          colorFill: { value: toHsla(defaults.colorFill), order: 101 },
          colorStroke: { value: toHsla(defaults.colorStroke), order: 102 },
        },
        { order: 100 }
      ),
      Parameters: folder(
        {
          shape: {
            value: defaults.shape,
            options: Object.keys(DotGridShapes) as DotGridShape[],
            order: 200,
          },
          size: { ...levaSlider(dotGridDef, 'size', defaults.size, { step: 0.1 }), order: 201 },
          gapX: { ...levaSlider(dotGridDef, 'gapX', defaults.gapX, { step: 1 }), order: 202 },
          gapY: { ...levaSlider(dotGridDef, 'gapY', defaults.gapY, { step: 1 }), order: 203 },
          strokeWidth: { ...levaSlider(dotGridDef, 'strokeWidth', defaults.strokeWidth, { step: 0.1 }), order: 204 },
          sizeRange: { ...levaSlider(dotGridDef, 'sizeRange', defaults.sizeRange), order: 205 },
          opacityRange: { ...levaSlider(dotGridDef, 'opacityRange', defaults.opacityRange), order: 206 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { ...levaSlider(dotGridDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }), order: 207 },
        },
        { order: 300 }
      ),
    };
  });

  useControls(() => {
    const presets = Object.fromEntries(
      dotGridPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
    return {
      Presets: folder(presets, { order: -1 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, dotGridDef);
  usePresetHighlight(dotGridPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={dotGridDef} currentParams={params}>
        <DotGrid {...params} />
      </ShaderContainer>
      <ShaderDetails shaderDef={dotGridDef} currentParams={params} />
    </>
  );
};

export default DotGridWithControls;
