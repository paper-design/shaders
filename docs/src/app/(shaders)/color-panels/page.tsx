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
import { levaSlider } from '@/helpers/leva-slider';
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
          speed: { ...levaSlider(colorPanelsDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(colorPanelsDef, 'scale', defaults.scale), order: 201 },
          density: { ...levaSlider(colorPanelsDef, 'density', defaults.density, { snaps: [1] }), order: 202 },
          angle1: { ...levaSlider(colorPanelsDef, 'angle1', defaults.angle1, { snaps: [0] }), order: 203 },
          angle2: { ...levaSlider(colorPanelsDef, 'angle2', defaults.angle2, { snaps: [0] }), order: 204 },
          length: { ...levaSlider(colorPanelsDef, 'length', defaults.length, { snaps: [1] }), order: 205 },
          edges: { value: defaults.edges, order: 206 },
          blur: { ...levaSlider(colorPanelsDef, 'blur', defaults.blur), order: 207 },
          fadeIn: { ...levaSlider(colorPanelsDef, 'fadeIn', defaults.fadeIn), order: 208 },
          fadeOut: { ...levaSlider(colorPanelsDef, 'fadeOut', defaults.fadeOut), order: 209 },
          gradient: { ...levaSlider(colorPanelsDef, 'gradient', defaults.gradient), order: 210 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: {
            ...levaSlider(colorPanelsDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }),
            order: 211,
          },
          offsetX: { ...levaSlider(colorPanelsDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 212 },
          offsetY: { ...levaSlider(colorPanelsDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 213 },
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
  usePresetHighlight(colorPanelsPresets, { colors, ...params });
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
