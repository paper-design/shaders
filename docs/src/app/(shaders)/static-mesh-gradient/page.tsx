'use client';

import { StaticMeshGradient, staticMeshGradientPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { staticMeshGradientMeta } from '@paper-design/shaders';
import { useColors } from '@/helpers/use-colors';
import { ShaderDetails } from '@/components/shader-details';
import { staticMeshGradientDef } from '@/shader-defs/static-mesh-gradient-def';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = staticMeshGradientPresets[0].params;

const StaticMeshGradientWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: staticMeshGradientMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      Parameters: folder(
        {
          scale: { value: defaults.scale, min: 0.01, max: 10, step: 0.01, order: 200 },
          positions: { value: defaults.positions, min: 0, max: 100, step: 0.1, order: 201 },
          waveX: { value: defaults.waveX, min: 0, max: 1, step: 0.01, order: 202 },
          waveXShift: { value: defaults.waveXShift, min: 0, max: 1, step: 0.01, order: 203 },
          waveY: { value: defaults.waveY, min: 0, max: 1, step: 0.01, order: 204 },
          waveYShift: { value: defaults.waveYShift, min: 0, max: 1, step: 0.01, order: 205 },
          mixing: { value: defaults.mixing, min: 0, max: 1, step: 0.01, order: 206 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { value: defaults.grainMixer, min: 0, max: 1, step: 0.01, order: 207 },
          grainOverlay: { value: defaults.grainOverlay, min: 0, max: 1, step: 0.01, order: 208 },
        },
        { order: 300 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, min: -360, max: 360, step: 1, order: 209 },
          offsetX: { value: defaults.offsetX, min: -1, max: 1, step: 0.01, order: 210 },
          offsetY: { value: defaults.offsetY, min: -1, max: 1, step: 0.01, order: 211 },
        },
        { order: 400 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      staticMeshGradientPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => {
          const { colors, ...presetParams } = preset;
          setColors(colors);
          setParamsSafe(params, setParams, presetParams);
        }),
      ])
    );
    return {
      Presets: folder(presets, { order: -1 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, staticMeshGradientDef, setColors);
  usePresetHighlight(staticMeshGradientPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={staticMeshGradientDef} currentParams={{ colors, ...params }}>
        <StaticMeshGradient {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={staticMeshGradientDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default StaticMeshGradientWithControls;
