import { liquidMetalPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { animatedImageCommonParams } from './common-param-def';

const defaultParams = liquidMetalPresets[0].params;

export const liquidMetalDef: ShaderDef = {
  name: 'Liquid Metal',
  description: 'Futuristic liquid metal material applied to uploaded logo or abstract shape.',
  params: [
    {
      name: 'colorBack',
      type: 'string',
      defaultValue: defaultParams.colorBack,
      isColor: true,
      description: 'Background color',
    },
    {
      name: 'colorTint',
      type: 'string',
      defaultValue: defaultParams.colorTint,
      isColor: true,
      description: 'Overlay color (color burn blending used)',
    },
    {
      name: 'image',
      type: 'HTMLImageElement | string',
      description: 'An optional image used as an effect mask. A transparent background is required.',
    },
    {
      name: 'shape',
      type: 'enum',
      defaultValue: defaultParams.shape,
      description: 'The predefined shape used as an effect mask (none = the effect fills the canvas), needs no image',
      options: ['none', 'circle', 'daisy', 'diamond', 'metaballs'],
    },
    {
      name: 'repetition',
      type: 'number',
      recommendedRange: [1, 10],
      defaultValue: defaultParams.repetition,
      description: 'Density of pattern stripes',
    },
    {
      name: 'contour',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.contour,
      description: 'Strength of the distortion on the shape edges',
    },
    {
      name: 'distortion',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.distortion,
      description: 'Noise distortion over the stripes pattern',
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
      name: 'angle',
      type: 'number',
      recommendedRange: [-360, 360],
      defaultValue: defaultParams.angle,
      description: 'The direction of pattern animation (angle relative to the shape)',
    },
    {
      name: 'shiftRed',
      type: 'number',
      recommendedRange: [-1, 1],
      defaultValue: defaultParams.shiftRed,
      description: 'R-channel dispersion',
    },
    {
      name: 'shiftBlue',
      type: 'number',
      recommendedRange: [-1, 1],
      defaultValue: defaultParams.shiftBlue,
      description: 'B-channel dispersion',
    },
    // {
    //   name: 'isImage',
    //   type: 'boolean',
    //   description: 'TODO',
    //   options: ['true', 'false'],
    // },
    // {
    //   name: 'suspendWhenProcessingImage',
    //   type: 'boolean',
    //   description: 'TODO',
    //   options: ['true', 'false'],
    // },
    ...animatedImageCommonParams.map((p): typeof p =>
      p.name === 'speed'
        ? { ...p, recommendedRange: [0, 5] }
        : p.name === 'scale'
          ? { ...p, recommendedRange: [0.01, 4] }
          : p
    ),
  ],
};
