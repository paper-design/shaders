'use client';

import { PerlinNoise, perlinNoisePresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { perlinNoiseDef } from '@/shader-defs/perlin-noise-def';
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
          speed: { value: defaults.speed, min: 0, max: 3, step: 0.01, order: 200 },
          scale: { value: defaults.scale, min: 0.01, max: 10, step: 0.01, order: 201 },
          proportion: { value: defaults.proportion, min: 0, max: 1, step: 0.01, order: 202 },
          softness: { value: defaults.softness, min: 0, max: 1, step: 0.01, order: 203 },
          octaveCount: { value: defaults.octaveCount, min: 1, max: 8, step: 1, order: 204 },
          lacunarity: { value: defaults.lacunarity, min: 1.5, max: 10, step: 0.01, order: 205 },
          persistence: { value: defaults.persistence, min: 0, max: 1, step: 0.01, order: 206 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, min: -360, max: 360, step: 1, order: 207 },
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
