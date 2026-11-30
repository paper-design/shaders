'use client';

import { Warp, WarpPattern, warpPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { warpMeta, WarpPatterns } from '@paper-design/shaders';
import { useColors } from '@/helpers/use-colors';
import { ShaderDetails } from '@/components/shader-details';
import { warpDef } from '@/shader-defs/warp-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = warpPresets[0].params;

const WarpWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: warpMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      Parameters: folder(
        {
          speed: { value: defaults.speed, ...levaRange(warpDef, 'speed'), order: 200 },
          scale: { value: defaults.scale, ...levaRange(warpDef, 'scale'), order: 201 },
          shape: { value: defaults.shape, options: Object.keys(WarpPatterns) as WarpPattern[], order: 202 },
          softness: { value: defaults.softness, ...levaRange(warpDef, 'softness'), order: 203 },
          proportion: { value: defaults.proportion, ...levaRange(warpDef, 'proportion'), order: 204 },
          swirl: { value: defaults.swirl, ...levaRange(warpDef, 'swirl'), order: 205 },
          swirlIterations: { value: defaults.swirlIterations, ...levaRange(warpDef, 'swirlIterations'), order: 206 },
          distortion: { value: defaults.distortion, ...levaRange(warpDef, 'distortion'), order: 207 },
          shapeScale: { value: defaults.shapeScale, ...levaRange(warpDef, 'shapeScale'), order: 208 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, ...levaRange(warpDef, 'rotation', 1), order: 209 },
        },
        { order: 300 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      warpPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  useUrlParams(params, setParams, warpDef, setColors);
  usePresetHighlight(warpPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={warpDef} currentParams={{ colors, ...params }}>
        <Warp {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={warpDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default WarpWithControls;
