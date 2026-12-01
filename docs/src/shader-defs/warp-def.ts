import { warpPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { animatedCommonParams } from './common-param-def';

const defaultParams = warpPresets[0].params;

export const warpDef: ShaderDef = {
  name: 'Warp',
  description:
    'Animated color fields warped by noise and swirls, applied over base patterns (checks, stripes, or split edge). Blends up to 10 colors with adjustable distribution, softness, distortion, and swirl. Great for fluid, smoky, or marbled effects.',
  params: [
    {
      name: 'colors',
      type: 'string[]',
      defaultValue: [],
      isColor: true,
      description: 'Up to 10 colors in the gradient',
    },
    {
      name: 'shape',
      type: 'enum',
      defaultValue: defaultParams.shape,
      description: 'Base pattern type',
      options: ['checks', 'stripes', 'edge'],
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
      name: 'proportion',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.proportion,
      description: 'Blend point between two colors (0.5 = equal distribution)',
    },
    {
      name: 'swirl',
      type: 'number',
      min: 0,
      recommendedRange: [0, 2],
      defaultValue: defaultParams.swirl,
      description: 'Strength of the swirl distortion (needs swirlIterations > 1)',
    },
    {
      name: 'swirlIterations',
      type: 'number',
      min: 1,
      max: 20,
      step: 1,
      defaultValue: defaultParams.swirlIterations,
      description: 'Number of layered swirl passes (integer), needs swirl > 0',
    },
    {
      name: 'distortion',
      type: 'number',
      min: 0,
      recommendedRange: [0, 2],
      defaultValue: defaultParams.distortion,
      description: 'Strength of noise-based distortion',
    },
    {
      name: 'shapeScale',
      type: 'number',
      min: 0,
      recommendedRange: [0, 2],
      defaultValue: defaultParams.shapeScale,
      description: 'Zoom level of the base pattern',
    },
    ...animatedCommonParams.map((p): typeof p =>
      p.name === 'speed'
        ? { ...p, recommendedRange: [0, 20] }
        : p.name === 'scale'
          ? { ...p, recommendedRange: [0.01, 10] }
          : p
    ),
  ],
};
