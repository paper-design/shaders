import { spiralPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { animatedCommonParams } from './common-param-def';

const defaultParams = spiralPresets[0].params;

export const spiralDef: ShaderDef = {
  name: 'Spiral',
  description:
    'A single-colored animated spiral that morphs across a wide range of shapes - from crisp, thin-lined geometry to flowing whirlpool forms and wavy, abstract rings.',
  params: [
    {
      name: 'colorBack',
      type: 'string',
      defaultValue: defaultParams.colorBack,
      isColor: true,
      description: 'Background color',
    },
    {
      name: 'colorFront',
      type: 'string',
      defaultValue: defaultParams.colorFront,
      isColor: true,
      description: 'Foreground (ink) color',
    },
    {
      name: 'softness',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.softness,
      description: 'Color transition sharpness (0 = hard edge, 1 = smooth gradient)',
    },
    {
      name: 'density',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.density,
      description: 'Spacing falloff simulating perspective (0 = flat spiral)',
    },
    {
      name: 'distortion',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.distortion,
      description: 'Power of shape distortion applied along the spiral',
    },
    {
      name: 'strokeWidth',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.strokeWidth,
      description: 'Thickness of spiral curve',
    },
    {
      name: 'strokeTaper',
      type: 'number',
      min: -1,
      max: 1,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.strokeTaper,
      description: 'How much the stroke thins away from center (0 = constant width)',
    },
    {
      name: 'strokeCap',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.strokeCap,
      description: 'Round cap at the start of the stroke (0 = pointed, 1 = round)',
    },
    {
      name: 'noise',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.noise,
      description: 'Noise distortion applied over the canvas (needs noiseFrequency > 0)',
    },
    {
      name: 'noiseFrequency',
      type: 'number',
      min: 0,
      max: 2,
      defaultValue: defaultParams.noiseFrequency,
      description: 'Noise frequency (needs noise > 0)',
    },
    ...animatedCommonParams.map((p): typeof p =>
      p.name === 'speed'
        ? { ...p, recommendedRange: [-10, 10] }
        : p.name === 'scale'
          ? { ...p, recommendedRange: [0.01, 4] }
          : p
    ),
  ],
};
