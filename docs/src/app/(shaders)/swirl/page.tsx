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
import { levaSlider } from '@/helpers/leva-slider';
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
          speed: { ...levaSlider(swirlDef, 'speed', defaults.speed, { snaps: [0] }), order: 200 },
          scale: { ...levaSlider(swirlDef, 'scale', defaults.scale), order: 201 },
          softness: { ...levaSlider(swirlDef, 'softness', defaults.softness), order: 202 },
          bandCount: { ...levaSlider(swirlDef, 'bandCount', defaults.bandCount), order: 203 },
          twist: { ...levaSlider(swirlDef, 'twist', defaults.twist), order: 204 },
          proportion: { ...levaSlider(swirlDef, 'proportion', defaults.proportion, { snaps: [0.5] }), order: 205 },
          center: { ...levaSlider(swirlDef, 'center', defaults.center), order: 206 },
          noise: { ...levaSlider(swirlDef, 'noise', defaults.noise), order: 207 },
          noiseFrequency: {
            ...levaSlider(swirlDef, 'noiseFrequency', defaults.noiseFrequency, { snaps: [1] }),
            order: 208,
          },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          offsetX: { ...levaSlider(swirlDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 209 },
          offsetY: { ...levaSlider(swirlDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 210 },
          rotation: { ...levaSlider(swirlDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }), order: 211 },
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
  usePresetHighlight(swirlPresets, { colors, ...params });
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
