import { metaballsPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { animatedCommonParams } from './common-param-def';

const defaultParams = metaballsPresets[0].params;

export const metaballsDef: ShaderDef = {
  name: 'Metaballs',
  description: 'Up to 20 colored gooey balls moving around the center and merging into smooth organic shapes.',
  params: [
    {
      name: 'colors',
      type: 'string[]',
      defaultValue: [],
      isColor: true,
      description: 'Up to 8 base colors, applied to the balls in order (colors beyond count are unused)',
    },
    {
      name: 'colorBack',
      type: 'string',
      defaultValue: defaultParams.colorBack,
      isColor: true,
      description: 'Background color',
    },
    {
      name: 'size',
      type: 'number',
      min: 0,
      recommendedRange: [0.01, 1.25],
      defaultValue: defaultParams.size,
      description: 'The size of the balls',
    },
    {
      name: 'count',
      type: 'number',
      min: 1,
      max: 20,
      defaultValue: defaultParams.count,
      description: 'Number of balls (fractional values shrink the last ball)',
    },
    ...animatedCommonParams.map((p): typeof p =>
      p.name === 'speed'
        ? { ...p, recommendedRange: [0, 10] }
        : p.name === 'scale'
          ? { ...p, recommendedRange: [0.01, 4] }
          : p
    ),
  ],
};
