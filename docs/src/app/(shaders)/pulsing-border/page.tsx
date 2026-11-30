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
          speed: { value: defaults.speed, min: 0, max: 5, step: 0.01, order: 200 },
          scale: { value: defaults.scale, min: 0.01, max: 2, step: 0.01, order: 201 },
          aspectRatio: {
            value: defaults.aspectRatio,
            options: Object.keys(PulsingBorderAspectRatios) as PulsingBorderAspectRatio[],
            order: 202,
          },
          roundness: { value: defaults.roundness, min: 0, max: 1, step: 0.01, order: 203 },
          softness: { value: defaults.softness, min: 0, max: 1, step: 0.01, order: 204 },
          thickness: { value: defaults.thickness, min: 0, max: 1, step: 0.01, order: 205 },
          intensity: { value: defaults.intensity, min: 0, max: 1, step: 0.01, order: 206 },
          bloom: { value: defaults.bloom, min: 0, max: 1, step: 0.01, order: 207 },
          spots: {
            value: defaults.spots,
            min: 1,
            max: pulsingBorderMeta.maxSpots,
            step: 1,
            order: 208,
          },
          spotSize: { value: defaults.spotSize, min: 0, max: 1, step: 0.01, order: 209 },
          pulse: { value: defaults.pulse, min: 0, max: 1, step: 0.01, order: 210 },
          smoke: { value: defaults.smoke, min: 0, max: 1, step: 0.01, order: 211 },
          smokeSize: { value: defaults.smokeSize, min: 0, max: 1, step: 0.01, order: 212 },
        },
        { order: 200 }
      ),
      Margins: folder(
        {
          marginLeft: { value: defaults.marginLeft, min: 0, max: 1, step: 0.01, order: 213 },
          marginRight: { value: defaults.marginRight, min: 0, max: 1, step: 0.01, order: 214 },
          marginTop: { value: defaults.marginTop, min: 0, max: 1, step: 0.01, order: 215 },
          marginBottom: { value: defaults.marginBottom, min: 0, max: 1, step: 0.01, order: 216 },
        },
        { order: 300 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, min: -360, max: 360, step: 1, order: 217 },
          offsetX: { value: defaults.offsetX, min: -1, max: 1, step: 0.01, order: 218 },
          offsetY: { value: defaults.offsetY, min: -1, max: 1, step: 0.01, order: 219 },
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
