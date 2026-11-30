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
import { levaRange } from '@/helpers/leva-range';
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
          scale: { value: defaults.scale, ...levaRange(staticMeshGradientDef, 'scale'), order: 200 },
          positions: { value: defaults.positions, ...levaRange(staticMeshGradientDef, 'positions'), order: 201 },
          waveX: { value: defaults.waveX, ...levaRange(staticMeshGradientDef, 'waveX'), order: 202 },
          waveXShift: { value: defaults.waveXShift, ...levaRange(staticMeshGradientDef, 'waveXShift'), order: 203 },
          waveY: { value: defaults.waveY, ...levaRange(staticMeshGradientDef, 'waveY'), order: 204 },
          waveYShift: { value: defaults.waveYShift, ...levaRange(staticMeshGradientDef, 'waveYShift'), order: 205 },
          mixing: { value: defaults.mixing, ...levaRange(staticMeshGradientDef, 'mixing'), order: 206 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { value: defaults.grainMixer, ...levaRange(staticMeshGradientDef, 'grainMixer'), order: 207 },
          grainOverlay: {
            value: defaults.grainOverlay,
            ...levaRange(staticMeshGradientDef, 'grainOverlay'),
            order: 208,
          },
        },
        { order: 300 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, ...levaRange(staticMeshGradientDef, 'rotation', 1), order: 209 },
          offsetX: { value: defaults.offsetX, ...levaRange(staticMeshGradientDef, 'offsetX'), order: 210 },
          offsetY: { value: defaults.offsetY, ...levaRange(staticMeshGradientDef, 'offsetY'), order: 211 },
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
