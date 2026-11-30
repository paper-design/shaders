'use client';

import { NeuroNoise, neuroNoisePresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { neuroNoiseDef } from '@/shader-defs/neuro-noise-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = neuroNoisePresets[0].params;

const NeuroNoiseWithControls = () => {
  const [params, setParams] = useControls(() => {
    const presets = Object.fromEntries(
      neuroNoisePresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );

    return {
      Colors: folder(
        {
          colorFront: { value: toHsla(defaults.colorFront), order: 100 },
          colorMid: { value: toHsla(defaults.colorMid), order: 101 },
          colorBack: { value: toHsla(defaults.colorBack), order: 102 },
        },
        { order: 100 }
      ),
      Parameters: folder(
        {
          speed: { value: defaults.speed, ...levaRange(neuroNoiseDef, 'speed'), order: 200 },
          scale: { value: defaults.scale, ...levaRange(neuroNoiseDef, 'scale'), order: 201 },
          brightness: { value: defaults.brightness, ...levaRange(neuroNoiseDef, 'brightness'), order: 202 },
          contrast: { value: defaults.contrast, ...levaRange(neuroNoiseDef, 'contrast'), order: 203 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, ...levaRange(neuroNoiseDef, 'rotation', 1), order: 204 },
        },
        { order: 300 }
      ),
      Presets: folder(presets, { order: -1 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, neuroNoiseDef);
  usePresetHighlight(neuroNoisePresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={neuroNoiseDef} currentParams={params}>
        <NeuroNoise {...params} />
      </ShaderContainer>
      <ShaderDetails
        shaderDef={neuroNoiseDef}
        currentParams={params}
        notes={
          <>
            Thanks to{' '}
            <a href="https://x.com/zozuar" target="_blank" rel="noopener">
              zozuar
            </a>{' '}
            for the amazing{' '}
            <a href="https://twigl.app/?ol=true&ss=-NOAlYulOVLklxMdxBDx" target="_blank" rel="noopener">
              recursive fractal noise algorithm
            </a>
            .
          </>
        }
      />
    </>
  );
};

export default NeuroNoiseWithControls;
