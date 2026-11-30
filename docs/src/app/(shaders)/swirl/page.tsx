'use client';

import { Swirl, swirlPresets, swirlMeta } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { useColors } from '@/helpers/use-colors';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { swirlDef } from '@/shader-defs/swirl-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = swirlPresets[0].params;

const SwirlWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: swirlMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      Parameters: folder(
        {
          speed: { value: defaults.speed, ...levaRange(swirlDef, 'speed'), order: 200 },
          scale: { value: defaults.scale, ...levaRange(swirlDef, 'scale'), order: 201 },
          softness: { value: defaults.softness, ...levaRange(swirlDef, 'softness'), order: 202 },
          bandCount: { value: defaults.bandCount, ...levaRange(swirlDef, 'bandCount'), order: 203 },
          twist: { value: defaults.twist, ...levaRange(swirlDef, 'twist'), order: 204 },
          proportion: { value: defaults.proportion, ...levaRange(swirlDef, 'proportion'), order: 205 },
          center: { value: defaults.center, ...levaRange(swirlDef, 'center'), order: 206 },
          noise: { value: defaults.noise, ...levaRange(swirlDef, 'noise'), order: 207 },
          noiseFrequency: { value: defaults.noiseFrequency, ...levaRange(swirlDef, 'noiseFrequency'), order: 208 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          offsetX: { value: defaults.offsetX, ...levaRange(swirlDef, 'offsetX'), order: 209 },
          offsetY: { value: defaults.offsetY, ...levaRange(swirlDef, 'offsetY'), order: 210 },
          rotation: { value: defaults.rotation, ...levaRange(swirlDef, 'rotation', 1), order: 211 },
        },
        { order: 300 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      swirlPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  // shaders when navigating (if two shaders have a colorBack param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, swirlDef, setColors);
  usePresetHighlight(swirlPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={swirlDef} currentParams={{ colors, ...params }}>
        <Swirl {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={swirlDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default SwirlWithControls;
