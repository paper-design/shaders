'use client';

import { GemSmoke, gemSmokePresets } from '@paper-design/shaders-react';
import { useControls, button, folder } from 'leva';
import { setParamsSafe, useResetLevaParams } from '@/helpers/use-reset-leva-params';
import { usePresetHighlight } from '@/helpers/use-preset-highlight';
import { cleanUpLevaParams } from '@/helpers/clean-up-leva-params';
import { gemSmokeMeta, GemSmokeShapes, GemSmokeShape } from '@paper-design/shaders';
import { ShaderFit } from '@paper-design/shaders';
import { levaDeleteImageButton, levaImageButton } from '@/helpers/leva-image-button';
import { useState, Suspense, useEffect, useCallback } from 'react';
import { ShaderDetails } from '@/components/shader-details';
import { ShaderContainer } from '@/components/shader-container';
import { useUrlParams } from '@/helpers/use-url-params';
import { gemSmokeDef } from '@/shader-defs/gem-smoke-def';
import { levaSlider } from '@/helpers/leva-slider';
import { toHsla } from '@/helpers/color-utils';
import { useColors } from '@/helpers/use-colors';

const { worldWidth, worldHeight, ...defaults } = gemSmokePresets[0].params;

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

const GemSmokeWithControls = () => {
  const [imageIdx, setImageIdx] = useState(-1);
  const [image, setImage] = useState<HTMLImageElement | string>('');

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
    maxColorCount: gemSmokeMeta.maxColorCount,
  });

  const [params, setParams] = useControls(() => {
    return {
      colorBack: { value: toHsla(defaults.colorBack), order: 100 },
      colorInner: { value: toHsla(defaults.colorInner), order: 101 },
      Parameters: folder(
        {
          speed: { ...levaSlider(gemSmokeDef, 'speed', defaults.speed), order: 200 },
          scale: { ...levaSlider(gemSmokeDef, 'scale', defaults.scale), order: 201 },
          size: { ...levaSlider(gemSmokeDef, 'size', defaults.size), order: 202 },
          outerDistortion: {
            ...levaSlider(gemSmokeDef, 'outerDistortion', defaults.outerDistortion),
            order: 203,
          },
          innerDistortion: {
            ...levaSlider(gemSmokeDef, 'innerDistortion', defaults.innerDistortion),
            order: 204,
          },
          outerGlow: { ...levaSlider(gemSmokeDef, 'outerGlow', defaults.outerGlow), order: 205 },
          innerGlow: { ...levaSlider(gemSmokeDef, 'innerGlow', defaults.innerGlow), order: 206 },
          offset: { ...levaSlider(gemSmokeDef, 'offset', defaults.offset, { snaps: [0] }), order: 207 },
          angle: { ...levaSlider(gemSmokeDef, 'angle', defaults.angle, { step: 1, snaps: [0] }), order: 208 },
        },
        { order: 200 }
      ),
      Image: folder(
        {
          'Upload image': levaImageButton((img?: HTMLImageElement) => setImage(img ?? '')),
          ...(image && { 'Delete image': levaDeleteImageButton(() => setImage('')) }),
        },
        { order: -1 }
      ),
      ImageOptions: folder(
        {
          shape: {
            value: defaults.shape,
            options: Object.keys(GemSmokeShapes) as GemSmokeShape[],
            order: 200,
            disabled: Boolean(image),
          },
        },
        { order: 1 }
      ),
    };
  }, [colors.length, image]);

  useControls(() => {
    const presets = Object.fromEntries(
      gemSmokePresets.map(({ name, params: { worldWidth, worldHeight, ...preset } }) => [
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
  useUrlParams(params, setParams, gemSmokeDef, setColors);
  usePresetHighlight(gemSmokePresets, { colors, ...params });
  cleanUpLevaParams(params);

  return (
    <>
      <ShaderContainer shaderDef={gemSmokeDef} currentParams={params}>
        <Suspense fallback={null}>
          <GemSmoke onClick={handleClick} {...params} colors={colors} image={image} suspendWhenProcessingImage />
        </Suspense>
      </ShaderContainer>
      <ShaderDetails
        shaderDef={gemSmokeDef}
        currentParams={{ colors, ...params }}
        codeSampleImageName="images/logos/diamond.svg"
      />
    </>
  );
};

export default GemSmokeWithControls;
