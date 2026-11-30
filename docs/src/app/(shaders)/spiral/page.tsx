'use client';

import { Spiral, spiralPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { spiralDef } from '@/shader-defs/spiral-def';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = spiralPresets[0].params;

const SpiralWithControls = () => {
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
          speed: { value: defaults.speed, min: -10, max: 10, step: 0.01, order: 200 },
          scale: { value: defaults.scale, min: 0.01, max: 4, step: 0.01, order: 201 },
          softness: { value: defaults.softness, min: 0, max: 1, step: 0.01, order: 202 },
          density: { value: defaults.density, min: 0, max: 1, step: 0.01, order: 203 },
          distortion: { value: defaults.distortion, min: 0, max: 1, step: 0.01, order: 204 },
          strokeWidth: { value: defaults.strokeWidth, min: 0, max: 1, step: 0.01, order: 205 },
          strokeTaper: { value: defaults.strokeTaper, min: 0, max: 1, step: 0.01, order: 206 },
          strokeCap: { value: defaults.strokeCap, min: 0, max: 1, step: 0.01, order: 207 },
          noise: { value: defaults.noise, min: 0, max: 1, step: 0.01, order: 208 },
          noiseFrequency: { value: defaults.noiseFrequency, min: 0, max: 2, step: 0.01, order: 209 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, min: -360, max: 360, step: 1, order: 210 },
          offsetX: { value: defaults.offsetX, min: -1, max: 1, step: 0.01, order: 211 },
          offsetY: { value: defaults.offsetY, min: -1, max: 1, step: 0.01, order: 212 },
        },
        { order: 300 }
      ),
    };
  });

  useControls(() => {
    const presets = Object.fromEntries(
      spiralPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
    return {
      Presets: folder(presets, { order: -1 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a colorBack param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, spiralDef);
  usePresetHighlight(spiralPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={spiralDef} currentParams={params}>
        <Spiral {...params} />
      </ShaderContainer>
      <ShaderDetails shaderDef={spiralDef} currentParams={params} />
    </>
  );
};

export default SpiralWithControls;
