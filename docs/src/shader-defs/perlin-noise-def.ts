import { perlinNoisePresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { animatedCommonParams } from './common-param-def';

const defaultParams = perlinNoisePresets[0].params;

export const perlinNoiseDef: ShaderDef = {
  name: 'Perlin Noise',
  description: 'Classic animated 3D Perlin noise with exposed controls.',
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
      description: 'Foreground color',
    },
    {
      name: 'proportion',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.proportion,
      description: 'Blend point between two colors (0.5 = equal distribution)',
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
      name: 'octaveCount',
      type: 'number',
      min: 1,
      max: 8,
      step: 1,
      defaultValue: defaultParams.octaveCount,
      description: 'Perlin noise octaves number (more octaves for more detailed patterns)',
    },
    {
      name: 'lacunarity',
      type: 'number',
      min: 1.5,
      max: 10,
      defaultValue: defaultParams.lacunarity,
      description: 'Frequency step, typically around 2. Defines how compressed the pattern is (needs octaveCount > 1)',
    },
    {
      name: 'persistence',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.persistence,
      description: 'Roughness, falloff between octaves (needs octaveCount > 1)',
    },
    ...animatedCommonParams.map((p): typeof p =>
      p.name === 'speed'
        ? { ...p, recommendedRange: [0, 3] }
        : p.name === 'scale'
          ? { ...p, recommendedRange: [0.01, 10] }
          : p
    ),
  ],
};
