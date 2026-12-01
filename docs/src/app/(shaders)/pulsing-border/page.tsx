'use client';

import { PulsingBorder, pulsingBorderPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { pulsingBorderMeta, PulsingBorderAspectRatios, PulsingBorderAspectRatio } from '@paper-design/shaders';
import { useColors } from '@/helpers/use-colors';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { pulsingBorderDef } from '@/shader-defs/pulsing-border-def';
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = pulsingBorderPresets[0].params;

const PulsingBorderWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: pulsingBorderMeta.maxColorCount,
  });
  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      Parameters: folder(
        {
          speed: { ...levaSlider(pulsingBorderDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(pulsingBorderDef, 'scale', defaults.scale), order: 201 },
          aspectRatio: {
            value: defaults.aspectRatio,
            options: Object.keys(PulsingBorderAspectRatios) as PulsingBorderAspectRatio[],
            order: 202,
          },
          roundness: { ...levaSlider(pulsingBorderDef, 'roundness', defaults.roundness), order: 203 },
          softness: { ...levaSlider(pulsingBorderDef, 'softness', defaults.softness), order: 204 },
          thickness: { ...levaSlider(pulsingBorderDef, 'thickness', defaults.thickness), order: 205 },
          intensity: { ...levaSlider(pulsingBorderDef, 'intensity', defaults.intensity), order: 206 },
          bloom: { ...levaSlider(pulsingBorderDef, 'bloom', defaults.bloom), order: 207 },
          spots: {
            ...levaSlider(pulsingBorderDef, 'spots', defaults.spots),
            order: 208,
          },
          spotSize: { ...levaSlider(pulsingBorderDef, 'spotSize', defaults.spotSize), order: 209 },
          pulse: { ...levaSlider(pulsingBorderDef, 'pulse', defaults.pulse), order: 210 },
          smoke: { ...levaSlider(pulsingBorderDef, 'smoke', defaults.smoke), order: 211 },
          smokeSize: { ...levaSlider(pulsingBorderDef, 'smokeSize', defaults.smokeSize), order: 212 },
        },
        { order: 200 }
      ),
      Margins: folder(
        {
          marginLeft: {
            ...levaSlider(pulsingBorderDef, 'marginLeft', defaults.marginLeft, { snaps: [0.1, 0.3, 0.5, 0.7, 0.9] }),
            order: 213,
          },
          marginRight: {
            ...levaSlider(pulsingBorderDef, 'marginRight', defaults.marginRight, { snaps: [0.1, 0.3, 0.5, 0.7, 0.9] }),
            order: 214,
          },
          marginTop: {
            ...levaSlider(pulsingBorderDef, 'marginTop', defaults.marginTop, { snaps: [0.1, 0.3, 0.5, 0.7, 0.9] }),
            order: 215,
          },
          marginBottom: {
            ...levaSlider(pulsingBorderDef, 'marginBottom', defaults.marginBottom, {
              snaps: [0.1, 0.3, 0.5, 0.7, 0.9],
            }),
            order: 216,
          },
        },
        { order: 300 }
      ),
      Transform: folder(
        {
          rotation: {
            ...levaSlider(pulsingBorderDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }),
            order: 217,
          },
          offsetX: { ...levaSlider(pulsingBorderDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 218 },
          offsetY: { ...levaSlider(pulsingBorderDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 219 },
        },
        { order: 400 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      pulsingBorderPresets.map(({ name, params: preset }) => [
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
  useUrlParams(params, setParams, pulsingBorderDef, setColors);
  usePresetHighlight(pulsingBorderPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={pulsingBorderDef} currentParams={{ colors, ...params }}>
        <PulsingBorder {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={pulsingBorderDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default PulsingBorderWithControls;
