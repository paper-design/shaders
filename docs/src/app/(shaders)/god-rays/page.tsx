'use client';

import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { GodRays, godRaysPresets } from '@paper-design/shaders-react';
import { godRaysMeta } from '@paper-design/shaders';
import { useControls, button, folder } from 'leva';
import { useColors } from '@/helpers/use-colors';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { godRaysDef } from '@/shader-defs/god-rays-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = godRaysPresets[0].params;

const GodRaysWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: godRaysMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      colorBloom: { value: toHsla(defaults.colorBloom), order: 101 },
      Parameters: folder(
        {
          speed: { value: defaults.speed, ...levaRange(godRaysDef, 'speed'), order: 200 },
          scale: { value: defaults.scale, ...levaRange(godRaysDef, 'scale'), order: 201 },
          intensity: { value: defaults.intensity, ...levaRange(godRaysDef, 'intensity'), order: 202 },
          density: { value: defaults.density, ...levaRange(godRaysDef, 'density'), order: 203 },
          spotty: { value: defaults.spotty, ...levaRange(godRaysDef, 'spotty'), order: 204 },
          midSize: { value: defaults.midSize, ...levaRange(godRaysDef, 'midSize'), order: 205 },
          midIntensity: { value: defaults.midIntensity, ...levaRange(godRaysDef, 'midIntensity'), order: 206 },
          bloom: { value: defaults.bloom, ...levaRange(godRaysDef, 'bloom'), order: 207 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          offsetX: { value: defaults.offsetX, ...levaRange(godRaysDef, 'offsetX'), order: 208 },
          offsetY: { value: defaults.offsetY, ...levaRange(godRaysDef, 'offsetY'), order: 209 },
          rotation: { value: defaults.rotation, ...levaRange(godRaysDef, 'rotation', 1), order: 210 },
        },
        { order: 300 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      godRaysPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  useUrlParams(params, setParams, godRaysDef, setColors);
  usePresetHighlight(godRaysPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={godRaysDef} currentParams={{ colors, ...params }}>
        <GodRays {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={godRaysDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default GodRaysWithControls;
