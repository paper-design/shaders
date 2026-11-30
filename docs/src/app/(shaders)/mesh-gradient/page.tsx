'use client';

import { MeshGradient, meshGradientPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { meshGradientMeta } from '@paper-design/shaders';
import { useColors } from '@/helpers/use-colors';
import { ShaderDetails } from '@/components/shader-details';
import { meshGradientDef } from '@/shader-defs/mesh-gradient-def';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = meshGradientPresets[0].params;

const MeshGradientWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: meshGradientMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      Parameters: folder(
        {
          speed: { value: defaults.speed, min: 0, max: 5, step: 0.01, order: 200 },
          scale: { value: defaults.scale, min: 0.01, max: 10, step: 0.01, order: 201 },
          distortion: { value: defaults.distortion, min: 0, max: 1, step: 0.01, order: 202 },
          swirl: { value: defaults.swirl, min: 0, max: 1, step: 0.01, order: 203 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { value: defaults.grainMixer, min: 0, max: 1, step: 0.01, order: 204 },
          grainOverlay: { value: defaults.grainOverlay, min: 0, max: 1, step: 0.01, order: 205 },
        },
        { order: 300 }
      ),
      Transform: folder(
        {
          offsetX: { value: defaults.offsetX, min: -1, max: 1, step: 0.01, order: 206 },
          offsetY: { value: defaults.offsetY, min: -1, max: 1, step: 0.01, order: 207 },
          rotation: { value: defaults.rotation, min: -360, max: 360, step: 1, order: 208 },
        },
        { order: 400 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      meshGradientPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => {
          const { colors, ...presetParams } = preset;
          setColors(colors);
          setParamsSafe(params, setParams, presetParams);
        }),
      ])
    );
    return {
      Presets: folder(presets, { order: -1 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, meshGradientDef, setColors);
  usePresetHighlight(meshGradientPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={meshGradientDef} currentParams={{ colors, ...params }}>
        <MeshGradient {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={meshGradientDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default MeshGradientWithControls;
