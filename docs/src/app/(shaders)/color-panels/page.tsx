'use client';

import { ColorPanels, colorPanelsPresets } from '@paper-design/shaders-react';

import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { colorPanelsMeta } from '@paper-design/shaders';
import { useColors } from '@/helpers/use-colors';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { colorPanelsDef } from '@/shader-defs/color-panels-def';
import { levaRange } from '@/helpers/leva-range';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';

const { worldWidth, worldHeight, ...defaults } = colorPanelsPresets[0].params;

const ColorPanelsWithControls = () => {
  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: colorPanelsMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      Parameters: folder(
        {
          speed: { value: defaults.speed, ...levaRange(colorPanelsDef, 'speed'), order: 200 },
          scale: { value: defaults.scale, ...levaRange(colorPanelsDef, 'scale'), order: 201 },
          density: { value: defaults.density, ...levaRange(colorPanelsDef, 'density'), order: 202 },
          angle1: { value: defaults.angle1, ...levaRange(colorPanelsDef, 'angle1'), order: 203 },
          angle2: { value: defaults.angle2, ...levaRange(colorPanelsDef, 'angle2'), order: 204 },
          length: { value: defaults.length, ...levaRange(colorPanelsDef, 'length'), order: 205 },
          edges: { value: defaults.edges, order: 206 },
          blur: { value: defaults.blur, ...levaRange(colorPanelsDef, 'blur'), order: 207 },
          fadeIn: { value: defaults.fadeIn, ...levaRange(colorPanelsDef, 'fadeIn'), order: 208 },
          fadeOut: { value: defaults.fadeOut, ...levaRange(colorPanelsDef, 'fadeOut'), order: 209 },
          gradient: { value: defaults.gradient, ...levaRange(colorPanelsDef, 'gradient'), order: 210 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { value: defaults.rotation, ...levaRange(colorPanelsDef, 'rotation', 1), order: 211 },
          offsetX: { value: defaults.offsetX, ...levaRange(colorPanelsDef, 'offsetX'), order: 212 },
          offsetY: { value: defaults.offsetY, ...levaRange(colorPanelsDef, 'offsetY'), order: 213 },
        },
        { order: 300 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      colorPanelsPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  useUrlParams(params, setParams, colorPanelsDef, setColors);
  usePresetHighlight(colorPanelsPresets, params);
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={colorPanelsDef} currentParams={{ colors, ...params }}>
        <ColorPanels {...params} colors={colors} />
      </ShaderContainer>
      <ShaderDetails shaderDef={colorPanelsDef} currentParams={{ colors, ...params }} />
    </>
  );
};

export default ColorPanelsWithControls;
