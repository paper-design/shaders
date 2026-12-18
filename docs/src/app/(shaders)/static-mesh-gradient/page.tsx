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
import { levaSlider } from '@/helpers/leva-slider';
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
          scale: { ...levaSlider(staticMeshGradientDef, 'scale', defaults.scale), order: 200 },
          positions: { ...levaSlider(staticMeshGradientDef, 'positions', defaults.positions), order: 201 },
          waveX: { ...levaSlider(staticMeshGradientDef, 'waveX', defaults.waveX), order: 202 },
          waveXShift: { ...levaSlider(staticMeshGradientDef, 'waveXShift', defaults.waveXShift), order: 203 },
          waveY: { ...levaSlider(staticMeshGradientDef, 'waveY', defaults.waveY), order: 204 },
          waveYShift: { ...levaSlider(staticMeshGradientDef, 'waveYShift', defaults.waveYShift), order: 205 },
          mixing: { ...levaSlider(staticMeshGradientDef, 'mixing', defaults.mixing), order: 206 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { ...levaSlider(staticMeshGradientDef, 'grainMixer', defaults.grainMixer), order: 207 },
          grainOverlay: {
            ...levaSlider(staticMeshGradientDef, 'grainOverlay', defaults.grainOverlay),
            order: 208,
          },
        },
        { order: 300 }
      ),
      Transform: folder(
        {
          rotation: {
            ...levaSlider(staticMeshGradientDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }),
            order: 209,
          },
          offsetX: { ...levaSlider(staticMeshGradientDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 210 },
          offsetY: { ...levaSlider(staticMeshGradientDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 211 },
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
  usePresetHighlight(staticMeshGradientPresets, { colors, ...params });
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
