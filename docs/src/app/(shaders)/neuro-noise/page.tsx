'use client';

import { NeuroNoise, neuroNoisePresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { neuroNoiseDef } from '@/shader-defs/neuro-noise-def';
import { levaSlider } from '@/helpers/leva-slider';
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
          speed: { ...levaSlider(neuroNoiseDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(neuroNoiseDef, 'scale', defaults.scale), order: 201 },
          brightness: { ...levaSlider(neuroNoiseDef, 'brightness', defaults.brightness), order: 202 },
          contrast: { ...levaSlider(neuroNoiseDef, 'contrast', defaults.contrast), order: 203 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: {
            ...levaSlider(neuroNoiseDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }),
            order: 204,
          },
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
