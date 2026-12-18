'use client';

import { StaticRadialGradient, staticRadialGradientPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { staticRadialGradientMeta } from '@paper-design/shaders';
import { useColors } from '@/helpers/use-colors';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { staticRadialGradientDef } from '@/shader-defs/static-radial-gradient-def';
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = staticRadialGradientPresets[0].params;

const StaticRadialGradientWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: staticRadialGradientMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      Parameters: folder(
        {
          scale: { ...levaSlider(staticRadialGradientDef, 'scale', defaults.scale), order: 200 },
          radius: { ...levaSlider(staticRadialGradientDef, 'radius', defaults.radius, { snaps: [1] }), order: 201 },
          focalDistance: {
            ...levaSlider(staticRadialGradientDef, 'focalDistance', defaults.focalDistance, { snaps: [1] }),
            order: 202,
          },
          focalAngle: {
            ...levaSlider(staticRadialGradientDef, 'focalAngle', defaults.focalAngle, { step: 1, snaps: [0] }),
            order: 203,
          },
          falloff: { ...levaSlider(staticRadialGradientDef, 'falloff', defaults.falloff, { snaps: [0] }), order: 204 },
          mixing: { ...levaSlider(staticRadialGradientDef, 'mixing', defaults.mixing), order: 205 },
        },
        { order: 200 }
      ),
      Distortion: folder(
        {
          distortion: { ...levaSlider(staticRadialGradientDef, 'distortion', defaults.distortion), order: 206 },
          distortionShift: {
            ...levaSlider(staticRadialGradientDef, 'distortionShift', defaults.distortionShift, { snaps: [0] }),
            order: 207,
          },
          distortionFreq: {
            ...levaSlider(staticRadialGradientDef, 'distortionFreq', defaults.distortionFreq),
            order: 208,
          },
        },
        { order: 300 }
      ),
      Grain: folder(
        {
          grainMixer: { ...levaSlider(staticRadialGradientDef, 'grainMixer', defaults.grainMixer), order: 209 },
          grainOverlay: {
            ...levaSlider(staticRadialGradientDef, 'grainOverlay', defaults.grainOverlay),
            order: 210,
          },
        },
        { order: 400 }
      ),
      Transform: folder(
        {
          offsetX: { ...levaSlider(staticRadialGradientDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 211 },
          offsetY: { ...levaSlider(staticRadialGradientDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 212 },
        },
        { order: 500 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      staticRadialGradientPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  useUrlParams(params, setParams, staticRadialGradientDef, setColors);
  usePresetHighlight(staticRadialGradientPresets, { colors, ...params });
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={staticRadialGradientDef} currentParams={{ colors, ...params }}>
        <StaticRadialGradient {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={staticRadialGradientDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default StaticRadialGradientWithControls;
