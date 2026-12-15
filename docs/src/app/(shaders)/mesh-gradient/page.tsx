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
import { levaSlider } from '@/helpers/leva-slider';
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
          speed: { ...levaSlider(meshGradientDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(meshGradientDef, 'scale', defaults.scale), order: 201 },
          distortion: { ...levaSlider(meshGradientDef, 'distortion', defaults.distortion), order: 202 },
          swirl: { ...levaSlider(meshGradientDef, 'swirl', defaults.swirl), order: 203 },
        },
        { order: 200 }
      ),
      Grain: folder(
        {
          grainMixer: { ...levaSlider(meshGradientDef, 'grainMixer', defaults.grainMixer), order: 204 },
          grainOverlay: { ...levaSlider(meshGradientDef, 'grainOverlay', defaults.grainOverlay), order: 205 },
        },
        { order: 300 }
      ),
      Transform: folder(
        {
          offsetX: { ...levaSlider(meshGradientDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 206 },
          offsetY: { ...levaSlider(meshGradientDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 207 },
          rotation: {
            ...levaSlider(meshGradientDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }),
            order: 208,
          },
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
  usePresetHighlight(meshGradientPresets, { colors, ...params });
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
