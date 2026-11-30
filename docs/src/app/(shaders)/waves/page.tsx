'use client';

import { Waves, type WavesParams, wavesPresets } from '@paper-design/shaders-react';

import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { wavesDef } from '@/shader-defs/waves-def';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = wavesPresets[0].params;

const WavesWithControls = () => {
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
          scale: { value: defaults.scale, min: 0.01, max: 10, step: 0.01, order: 200 },
          frequency: { value: defaults.frequency, min: 0, max: 2, step: 0.01, order: 201 },
          amplitude: { value: defaults.amplitude, min: 0, max: 10, step: 0.01, order: 202 },
          spacing: { value: defaults.spacing, min: 0, max: 10, step: 0.01, order: 203 },
          proportion: { value: defaults.proportion, min: 0, max: 1, step: 0.01, order: 204 },
          softness: { value: defaults.softness, min: 0, max: 1, step: 0.01, order: 205 },
          shape: { value: defaults.shape, min: 0, max: 3, step: 0.01, order: 206 },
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
      wavesPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  useUrlParams(params, setParams, wavesDef);
  usePresetHighlight(wavesPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={wavesDef} currentParams={params}>
        <Waves {...params} />
      </ShaderContainer>
      <ShaderDetails shaderDef={wavesDef} currentParams={params} />
    </>
  );
};

export default WavesWithControls;
