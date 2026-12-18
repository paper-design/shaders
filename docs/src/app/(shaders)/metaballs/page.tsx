'use client';

import { Metaballs, metaballsPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { metaballsMeta } from '@paper-design/shaders';
import { useColors } from '@/helpers/use-colors';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { metaballsDef } from '@/shader-defs/metaballs-def';
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = metaballsPresets[0].params;

const MetaballsWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: metaballsMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      Parameters: folder(
        {
          speed: { ...levaSlider(metaballsDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(metaballsDef, 'scale', defaults.scale), order: 201 },
          size: { ...levaSlider(metaballsDef, 'size', defaults.size, { snaps: [1] }), order: 202 },
          count: { ...levaSlider(metaballsDef, 'count', defaults.count), order: 203 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          offsetX: { ...levaSlider(metaballsDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 204 },
          offsetY: { ...levaSlider(metaballsDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 205 },
          rotation: { ...levaSlider(metaballsDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }), order: 206 },
        },
        { order: 300 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      metaballsPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  useUrlParams(params, setParams, metaballsDef, setColors);
  usePresetHighlight(metaballsPresets, { colors, ...params });
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={metaballsDef} currentParams={{ colors, ...params }}>
        <Metaballs {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={metaballsDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default MetaballsWithControls;
