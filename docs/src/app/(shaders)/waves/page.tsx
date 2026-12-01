'use client';

import { Waves, type WavesParams, wavesPresets } from '@paper-design/shaders-react';

import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { wavesDef } from '@/shader-defs/waves-def';
import { levaSlider } from '@/helpers/leva-slider';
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
          scale: { ...levaSlider(wavesDef, 'scale', defaults.scale), order: 200 },
          frequency: { ...levaSlider(wavesDef, 'frequency', defaults.frequency, { snaps: [1] }), order: 201 },
          amplitude: { ...levaSlider(wavesDef, 'amplitude', defaults.amplitude, { snaps: [1] }), order: 202 },
          spacing: { ...levaSlider(wavesDef, 'spacing', defaults.spacing, { snaps: [1] }), order: 203 },
          proportion: { ...levaSlider(wavesDef, 'proportion', defaults.proportion, { snaps: [0.5] }), order: 204 },
          softness: { ...levaSlider(wavesDef, 'softness', defaults.softness), order: 205 },
          shape: { ...levaSlider(wavesDef, 'shape', defaults.shape, { snaps: [1] }), order: 206 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { ...levaSlider(wavesDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }), order: 207 },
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
