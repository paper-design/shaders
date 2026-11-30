'use client';

import { Dithering, ditheringPresets } from '@paper-design/shaders-react';

import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { DitheringShape, DitheringShapes, DitheringType, DitheringTypes } from '@paper-design/shaders';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { ditheringDef } from '@/shader-defs/dithering-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = ditheringPresets[0].params;

const DitheringWithControls = () => {
  const [params, setParams] = useControls(() => {
    const presets = Object.fromEntries(
      ditheringPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => setParamsSafe(params, setParams, preset)),
      ])
    );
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
          speed: { value: defaults.speed, ...levaRange(ditheringDef, 'speed'), order: 200 },
          scale: { value: defaults.scale, ...levaRange(ditheringDef, 'scale'), order: 201 },
          type: { value: defaults.type, options: Object.keys(DitheringTypes) as DitheringType[], order: 202 },
          shape: { value: defaults.shape, options: Object.keys(DitheringShapes) as DitheringShape[], order: 203 },
          size: { value: defaults.size, ...levaRange(ditheringDef, 'size', 0.1), order: 204 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          offsetX: { value: defaults.offsetX, ...levaRange(ditheringDef, 'offsetX'), order: 205 },
          offsetY: { value: defaults.offsetY, ...levaRange(ditheringDef, 'offsetY'), order: 206 },
          rotation: { value: defaults.rotation, ...levaRange(ditheringDef, 'rotation', 1), order: 207 },
        },
        { order: 300 }
      ),
      Presets: folder(presets, { order: -1 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a colorBack param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, ditheringDef);
  usePresetHighlight(ditheringPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={ditheringDef} currentParams={params}>
        <Dithering {...params} />
      </ShaderContainer>
      <ShaderDetails shaderDef={ditheringDef} currentParams={params} />
    </>
  );
};

export default DitheringWithControls;
