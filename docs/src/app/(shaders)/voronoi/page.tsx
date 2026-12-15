'use client';

import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { Voronoi, voronoiPresets } from '@paper-design/shaders-react';
import { voronoiMeta } from '@paper-design/shaders';
import { useControls, button, folder } from 'leva';
import { useColors } from '@/helpers/use-colors';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { voronoiDef } from '@/shader-defs/voronoi-def';
import { levaSlider } from '@/helpers/leva-slider';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = voronoiPresets[0].params;

const VoronoiWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: voronoiMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorGlow: { value: toHsla(defaults.colorGlow), order: 100 },
      colorGap: { value: toHsla(defaults.colorGap), order: 101 },
      Parameters: folder(
        {
          speed: { ...levaSlider(voronoiDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(voronoiDef, 'scale', defaults.scale), order: 201 },
          stepsPerColor: { ...levaSlider(voronoiDef, 'stepsPerColor', defaults.stepsPerColor), order: 202 },
          glow: { ...levaSlider(voronoiDef, 'glow', defaults.glow), order: 203 },
          gap: { ...levaSlider(voronoiDef, 'gap', defaults.gap), order: 204 },
          distortion: { ...levaSlider(voronoiDef, 'distortion', defaults.distortion), order: 205 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { ...levaSlider(voronoiDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }), order: 206 },
        },
        { order: 300 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      voronoiPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  useUrlParams(params, setParams, voronoiDef, setColors);
  usePresetHighlight(voronoiPresets, { colors, ...params });
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={voronoiDef} currentParams={{ colors, ...params }}>
        <Voronoi {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails
        shaderDef={voronoiDef}
        currentParams={{ colors, ...params }}
        notes={
          <>
            Thanks to{' '}
            <a href="https://x.com/iquilezles" target="_blank" rel="noopener">
              Inigo Quilez
            </a>{' '}
            for the amazing{' '}
            <a href="https://iquilezles.org/articles/voronoilines/" target="_blank" rel="noopener">
              solution on Voronoi cell boundaries
            </a>
            .
          </>
        }
      />
    </>
  );
};

export default VoronoiWithControls;
