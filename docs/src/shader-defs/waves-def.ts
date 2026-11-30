import { wavesPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { staticCommonParams } from './common-param-def';

const defaultParams = wavesPresets[0].params;

export const wavesDef: ShaderDef = {
  name: 'Waves',
  description: 'Static line pattern configurable into textures ranging from sharp zigzags to smooth flowing waves.',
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
      name: 'frequency',
      type: 'number',
      min: 0,
      recommendedRange: [0, 2],
      defaultValue: defaultParams.frequency,
      description: 'Wave frequency (needs amplitude > 0)',
    },
    {
      name: 'amplitude',
      type: 'number',
      recommendedRange: [0, 10],
      defaultValue: defaultParams.amplitude,
      description: 'Wave amplitude (at frequency = 0 it only shifts the lines)',
    },
    {
      name: 'spacing',
      type: 'number',
      min: 0,
      recommendedRange: [0, 10],
      defaultValue: defaultParams.spacing,
      description: 'Space between every two wavy lines',
    },
    {
      name: 'proportion',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.proportion,
      description: 'Blend point between front and back colors (0.5 = equal distribution)',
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
      name: 'shape',
      type: 'number',
      min: 0,
      max: 3,
      defaultValue: defaultParams.shape,
      description:
        'Line shape: 0 = zigzag, 1 = sine, 2 and 3 = irregular waves, morphing gradually in between (needs amplitude > 0, frequency > 0)',
    },
    ...staticCommonParams.map((p): typeof p => (p.name === 'scale' ? { ...p, recommendedRange: [0.01, 10] } : p)),
  ],
};
