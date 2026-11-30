import { staticMeshGradientPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { staticCommonParams } from './common-param-def';

const defaultParams = staticMeshGradientPresets[0].params;

export const staticMeshGradientDef: ShaderDef = {
  name: 'Static Mesh Gradient',
  description:
    'Multi-point mesh gradient with up to 10 color spots, enhanced by two-direction warping, adjustable blend sharpness, and grain controls. Perfect for elegant wallpapers and atmospheric backdrops.',
  params: [
    {
      name: 'colors',
      type: 'string[]',
      defaultValue: [],
      isColor: true,
      description: 'Up to 10 colors used in the gradient',
    },
    {
      name: 'positions',
      type: 'number',
      recommendedRange: [0, 100],
      defaultValue: defaultParams.positions,
      description: 'Color spots placement',
    },
    {
      name: 'waveX',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.waveX,
      description: 'Strength of sine wave distortion along X axis',
    },
    {
      name: 'waveXShift',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.waveXShift,
      description: 'Phase offset applied to the X-axis wave (needs waveX > 0)',
    },
    {
      name: 'waveY',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.waveY,
      description: 'Strength of sine wave distortion along Y axis',
    },
    {
      name: 'waveYShift',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.waveYShift,
      description: 'Phase offset applied to the Y-axis wave (needs waveY > 0)',
    },
    {
      name: 'mixing',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.mixing,
      description: 'Blending behavior (sharper vs. smoother color transitions)',
    },
    {
      name: 'grainMixer',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.grainMixer,
      description: 'Strength of grain distortion applied to the shapes’ edges',
    },
    {
      name: 'grainOverlay',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.grainOverlay,
      description: 'Post-processing b/w grain overlay',
    },
    ...staticCommonParams.map((p): typeof p => (p.name === 'scale' ? { ...p, recommendedRange: [0.01, 10] } : p)),
  ],
};
