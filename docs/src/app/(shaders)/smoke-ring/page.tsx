'use client';

import { SmokeRing, smokeRingPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { smokeRingMeta } from '@paper-design/shaders';
import { useColors } from '@/helpers/use-colors';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { smokeRingDef } from '@/shader-defs/smoke-ring-def';
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = smokeRingPresets[0].params;

const SmokeRingWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: smokeRingMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      Parameters: folder(
        {
          speed: { ...levaSlider(smokeRingDef, 'speed', defaults.speed, { snaps: [0] }), order: 200 },
          scale: { ...levaSlider(smokeRingDef, 'scale', defaults.scale), order: 201 },
          thickness: { ...levaSlider(smokeRingDef, 'thickness', defaults.thickness), order: 202 },
          radius: { ...levaSlider(smokeRingDef, 'radius', defaults.radius), order: 203 },
          innerShape: { ...levaSlider(smokeRingDef, 'innerShape', defaults.innerShape, { snaps: [1] }), order: 204 },
          noiseScale: { ...levaSlider(smokeRingDef, 'noiseScale', defaults.noiseScale, { snaps: [1] }), order: 205 },
          noiseIterations: {
            ...levaSlider(smokeRingDef, 'noiseIterations', defaults.noiseIterations),
            order: 206,
          },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          offsetX: { ...levaSlider(smokeRingDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 207 },
          offsetY: { ...levaSlider(smokeRingDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 208 },
          rotation: { ...levaSlider(smokeRingDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }), order: 209 },
        },
        { order: 300 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      smokeRingPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  // shaders when navigating (if two shaders have a colorInner param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, smokeRingDef, setColors);
  usePresetHighlight(smokeRingPresets, { colors, ...params });
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={smokeRingDef} currentParams={{ colors, ...params }}>
        <SmokeRing {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={smokeRingDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default SmokeRingWithControls;
