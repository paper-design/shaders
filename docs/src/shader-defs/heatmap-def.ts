import { heatmapPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { animatedImageCommonParams } from './common-param-def';

const defaultParams = heatmapPresets[0].params;

export const heatmapDef: ShaderDef = {
  name: 'Heatmap',
  description:
    'A glowing gradient of colors flowing through an input shape. The effect creates a smoothly animated wave of intensity across the image. With default colors, it shifts from cool blues to hot reds, like thermal energy radiating through the shape.',
  params: [
    {
      name: 'colors',
      type: 'string[]',
      defaultValue: [],
      isColor: true,
      description: 'Up to 10 colors used to color the heatmap',
    },
    {
      name: 'colorBack',
      type: 'string',
      defaultValue: defaultParams.colorBack,
      isColor: true,
      description: 'Background color',
    },
    {
      name: 'image',
      type: 'HTMLImageElement | string',
      description: 'The image to use for the effect',
    },
    {
      name: 'angle',
      type: 'number',
      recommendedRange: [-360, 360],
      defaultValue: defaultParams.angle,
      description: 'The direction of the heatwaves (angle relative to the shape), needs innerGlow or outerGlow > 0',
    },
    {
      name: 'noise',
      type: 'number',
      defaultValue: defaultParams.noise,
      min: 0,
      recommendedRange: [0, 1],
      description: 'Grain applied across the entire graphic',
    },
    {
      name: 'innerGlow',
      type: 'number',
      defaultValue: defaultParams.innerGlow,
      min: 0,
      recommendedRange: [0, 1],
      description: 'The size of the heated area inside the input shape',
    },
    {
      name: 'outerGlow',
      type: 'number',
      defaultValue: defaultParams.outerGlow,
      min: 0,
      recommendedRange: [0, 1],
      description: 'The size of the heated area outside the input shape',
    },
    {
      name: 'contour',
      type: 'number',
      recommendedRange: [0, 1],
      defaultValue: defaultParams.contour,
      description: 'The heat intensity near the edges of the input shape',
    },
    // {
    //   name: 'suspendWhenProcessingImage',
    //   type: 'boolean',
    //   description: 'Render the React Suspense boundary fallback while the image is being processed',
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
