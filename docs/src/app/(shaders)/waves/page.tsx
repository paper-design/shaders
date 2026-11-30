'use client';

import { Waves, type WavesParams, wavesPresets } from '@paper-design/shaders-react';

import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { wavesDef } from '@/shader-defs/waves-def';
import { levaRange } from '@/helpers/leva-range';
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
          scale: { value: defaults.scale, ...levaRange(wavesDef, 'scale'), order: 200 },
          frequency: { value: defaults.frequency, ...levaRange(wavesDef, 'frequency'), order: 201 },
          amplitude: { value: defaults.amplitude, ...levaRange(wavesDef, 'amplitude'), order: 202 },
          spacing: { value: defaults.spacing, ...levaRange(wavesDef, 'spacing'), order: 203 },
          proportion: { value: defaults.proportion, ...levaRange(wavesDef, 'proportion'), order: 204 },
          softness: { value: defaults.softness, ...levaRange(wavesDef, 'softness'), order: 205 },
          shape: { value: defaults.shape, ...levaRange(wavesDef, 'shape'), order: 206 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, ...levaRange(wavesDef, 'rotation', 1), order: 207 },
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
