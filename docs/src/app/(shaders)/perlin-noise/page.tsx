'use client';

import { PerlinNoise, perlinNoisePresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { perlinNoiseDef } from '@/shader-defs/perlin-noise-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = perlinNoisePresets[0].params;

const PerlinNoiseWithControls = () => {
  const [params, setParams] = useControls(() => {
    return {
      Colors: folder(
        {
          colorBack: { value: toHsla(defaults.colorBack), order: 100 },
          colorFront: { value: toHsla(defaults.colorFront), order: 101 },
        },
        { order: 100 }
      ),
      Parameters: folder(
        {
          speed: { value: defaults.speed, ...levaRange(perlinNoiseDef, 'speed'), order: 200 },
          scale: { value: defaults.scale, ...levaRange(perlinNoiseDef, 'scale'), order: 201 },
          proportion: { value: defaults.proportion, ...levaRange(perlinNoiseDef, 'proportion'), order: 202 },
          softness: { value: defaults.softness, ...levaRange(perlinNoiseDef, 'softness'), order: 203 },
          octaveCount: { value: defaults.octaveCount, ...levaRange(perlinNoiseDef, 'octaveCount'), order: 204 },
          lacunarity: { value: defaults.lacunarity, ...levaRange(perlinNoiseDef, 'lacunarity'), order: 205 },
          persistence: { value: defaults.persistence, ...levaRange(perlinNoiseDef, 'persistence'), order: 206 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, ...levaRange(perlinNoiseDef, 'rotation', 1), order: 207 },
        },
        { order: 300 }
      ),
    };
  });

  useControls(() => {
    const presets = Object.fromEntries(
      perlinNoisePresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
    return {
      Presets: folder(presets, { order: -1 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a colorFront param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, perlinNoiseDef);
  usePresetHighlight(perlinNoisePresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={perlinNoiseDef} currentParams={params}>
        <PerlinNoise {...params} />
      </ShaderContainer>
      <ShaderDetails shaderDef={perlinNoiseDef} currentParams={params} />
    </>
  );
};

export default PerlinNoiseWithControls;
