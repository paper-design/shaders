'use client';

import { PerlinNoise, perlinNoisePresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { perlinNoiseDef } from '@/shader-defs/perlin-noise-def';
import { levaSlider } from '@/helpers/leva-slider';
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
          speed: { ...levaSlider(perlinNoiseDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(perlinNoiseDef, 'scale', defaults.scale), order: 201 },
          proportion: {
            ...levaSlider(perlinNoiseDef, 'proportion', defaults.proportion, { snaps: [0.5] }),
            order: 202,
          },
          softness: { ...levaSlider(perlinNoiseDef, 'softness', defaults.softness), order: 203 },
          octaveCount: { ...levaSlider(perlinNoiseDef, 'octaveCount', defaults.octaveCount), order: 204 },
          lacunarity: { ...levaSlider(perlinNoiseDef, 'lacunarity', defaults.lacunarity), order: 205 },
          persistence: { ...levaSlider(perlinNoiseDef, 'persistence', defaults.persistence), order: 206 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: {
            ...levaSlider(perlinNoiseDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }),
            order: 207,
          },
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
