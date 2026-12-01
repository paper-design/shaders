'use client';

import { Spiral, spiralPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { spiralDef } from '@/shader-defs/spiral-def';
import { levaSlider } from '@/helpers/leva-slider';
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
          speed: { ...levaSlider(spiralDef, 'speed', defaults.speed, { snaps: [0] }), order: 200 },
          scale: { ...levaSlider(spiralDef, 'scale', defaults.scale), order: 201 },
          softness: { ...levaSlider(spiralDef, 'softness', defaults.softness), order: 202 },
          density: { ...levaSlider(spiralDef, 'density', defaults.density), order: 203 },
          distortion: { ...levaSlider(spiralDef, 'distortion', defaults.distortion), order: 204 },
          strokeWidth: { ...levaSlider(spiralDef, 'strokeWidth', defaults.strokeWidth, { snaps: [0.5] }), order: 205 },
          strokeTaper: { ...levaSlider(spiralDef, 'strokeTaper', defaults.strokeTaper), order: 206 },
          strokeCap: { ...levaSlider(spiralDef, 'strokeCap', defaults.strokeCap), order: 207 },
          noise: { ...levaSlider(spiralDef, 'noise', defaults.noise), order: 208 },
          noiseFrequency: {
            ...levaSlider(spiralDef, 'noiseFrequency', defaults.noiseFrequency, { snaps: [1] }),
            order: 209,
          },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { ...levaSlider(spiralDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }), order: 210 },
          offsetX: { ...levaSlider(spiralDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 211 },
          offsetY: { ...levaSlider(spiralDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 212 },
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
