'use client';

import { GrainGradient, grainGradientPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { grainGradientMeta, GrainGradientShape, GrainGradientShapes } from '@paper-design/shaders';
import { useColors } from '@/helpers/use-colors';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { grainGradientDef } from '@/shader-defs/grain-gradient-def';
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = grainGradientPresets[0].params;

const GrainGradientWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: grainGradientMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      Parameters: folder(
        {
          speed: { ...levaSlider(grainGradientDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(grainGradientDef, 'scale', defaults.scale), order: 201 },
          shape: {
            value: defaults.shape,
            options: Object.keys(GrainGradientShapes) as GrainGradientShape[],
            order: 202,
          },
          softness: { ...levaSlider(grainGradientDef, 'softness', defaults.softness), order: 203 },
          intensity: { ...levaSlider(grainGradientDef, 'intensity', defaults.intensity), order: 204 },
          noise: { ...levaSlider(grainGradientDef, 'noise', defaults.noise), order: 205 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: {
            ...levaSlider(grainGradientDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }),
            order: 206,
          },
          offsetX: { ...levaSlider(grainGradientDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 207 },
          offsetY: { ...levaSlider(grainGradientDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 208 },
        },
        { order: 300 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      grainGradientPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  useUrlParams(params, setParams, grainGradientDef, setColors);
  usePresetHighlight(grainGradientPresets, { colors, ...params });
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={grainGradientDef} currentParams={{ colors, ...params }}>
        <GrainGradient {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={grainGradientDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default GrainGradientWithControls;
