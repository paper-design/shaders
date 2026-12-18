'use client';

import { Heatmap, heatmapMeta, heatmapPresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { Suspense, useState, useEffect, useCallback } from 'react';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { toHsla } from '@/helpers/color-utils';
import { ShaderDetails } from '@/components/shader-details';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';
import { heatmapDef } from '@/shader-defs/heatmap-def';
import { levaSlider } from '@/helpers/leva-slider';
import { useColors } from '@/helpers/use-colors';
import { levaImageButton } from '@/helpers/leva-image-button';

const { worldWidth, worldHeight, ...defaults } = heatmapPresets[0].params;

const imageFiles = [
  'contra.svg',
  'apple.svg',
  'paradigm.svg',
  'paper-logo-only.svg',
  'brave.svg',
  'capy.svg',
  'infinite.svg',
  'linear.svg',
  'mercury.svg',
  'mymind.svg',
  'resend.svg',
  'shopify.svg',
  'wealth-simple.svg',
  'chanel.svg',
  'cibc.svg',
  'cloudflare.svg',
  'discord.svg',
  'nasa.svg',
  'nike.svg',
  'volkswagen.svg',
  'diamond.svg',
] as const;

const HeatmapWithControls = () => {
  const [imageIdx, setImageIdx] = useState(-1);
  const [image, setImage] = useState<HTMLImageElement | string>('/images/logos/diamond.svg');

  useEffect(() => {
    if (imageIdx >= 0) {
      const name = imageFiles[imageIdx];
      const img = new Image();
      img.src = `/images/logos/${name}`;
      img.onload = () => setImage(img);
    }
  }, [imageIdx]);

  const handleClick = useCallback(() => {
    setImageIdx((prev) => (prev + 1) % imageFiles.length);
    // setImageIdx(() => Math.floor(Math.random() * imageFiles.length));
  }, []);

  const { colors, setColors } = useColors({
    defaultColors: defaults.colors,
    maxColorCount: heatmapMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      Parameters: folder(
        {
          speed: { ...levaSlider(heatmapDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(heatmapDef, 'scale', defaults.scale), order: 201 },
          angle: { ...levaSlider(heatmapDef, 'angle', defaults.angle, { step: 1, snaps: [0] }), order: 202 },
          noise: { ...levaSlider(heatmapDef, 'noise', defaults.noise), order: 203 },
          innerGlow: { ...levaSlider(heatmapDef, 'innerGlow', defaults.innerGlow), order: 204 },
          outerGlow: { ...levaSlider(heatmapDef, 'outerGlow', defaults.outerGlow), order: 205 },
          contour: { ...levaSlider(heatmapDef, 'contour', defaults.contour), order: 206 },
        },
        { order: 200 }
      ),
      Transform: folder(
        {
          rotation: { ...levaSlider(heatmapDef, 'rotation', defaults.rotation, { step: 1, snaps: [0] }), order: 207 },
          offsetX: { ...levaSlider(heatmapDef, 'offsetX', defaults.offsetX, { snaps: [0] }), order: 208 },
          offsetY: { ...levaSlider(heatmapDef, 'offsetY', defaults.offsetY, { snaps: [0] }), order: 209 },
        },
        { order: 300 }
      ),
      Image: folder(
        {
          'Upload image': levaImageButton((img?: HTMLImageElement) => setImage(img ?? '')),
        },
        { order: -1 }
      ),
    };
  }, [colors.length]);

  useControls(() => {
    const presets = Object.fromEntries(
      heatmapPresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
        name,
        button(() => {
          const { colors, ...presetParams } = preset;
          setColors(colors);
          setParamsSafe(params, setParams, presetParams);
        }),
      ])
    );
    return {
      Presets: folder(presets, { order: -2 }),
    };
  });

  // Reset to defaults on mount, so that Leva doesn't show values from other
  // shaders when navigating (if two shaders have a color1 param for example)
  useResetLevaParams(params, setParams, defaults);
  useUrlParams(params, setParams, heatmapDef, setColors);
  usePresetHighlight(heatmapPresets, { colors, ...params });
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={heatmapDef} currentParams={{ colors, ...params }}>
        <Suspense fallback={null}>
          <Heatmap onClick={handleClick} {...params} colors={colors} image={image} suspendWhenProcessingImage />
        </Suspense>
      </ShaderContainer>
      <ShaderDetails
        shaderDef={heatmapDef}
        currentParams={{ colors, ...params }}
        codeSampleImageName="images/logos/diamond.svg"
      />
    </>
  );
};

export default HeatmapWithControls;
