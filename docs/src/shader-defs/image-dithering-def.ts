import { imageDitheringPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { staticImageCommonParams } from './common-param-def';

const defaultParams = imageDitheringPresets[0].params;

export const imageDitheringDef: ShaderDef = {
  name: 'Image Dithering',
  hasHtmlInCanvasPage: true,
  description:
    'A dithering image filter with support for 4 dithering modes and multiple color palettes (2-color, 3-color, and multicolor options, using either predefined colors or colors sampled from the original image).',
  params: [
    {
      name: 'colorBack',
      type: 'string',
      defaultValue: defaultParams.colorBack,
      isColor: true,
      description: 'Background color (needs originalColors off)',
    },
    {
      name: 'colorFront',
      type: 'string',
      defaultValue: defaultParams.colorFront,
      isColor: true,
      description: 'Foreground color (needs originalColors off)',
    },
    {
      name: 'colorHighlight',
      type: 'string',
      defaultValue: defaultParams.colorHighlight,
      isColor: true,
      description:
        'Secondary foreground color (set it same as colorFront to get a classic 2-color dithering), needs originalColors off',
    },
    {
      name: 'image',
      type: 'HTMLImageElement | string',
      description: 'Image to use for the effect',
    },
    {
      name: 'type',
      type: 'enum',
      defaultValue: defaultParams.type,
      description: 'Dithering type',
      options: ['random', '2x2', '4x4', '8x8'],
    },
    {
      name: 'originalColors',
      type: 'boolean',
      defaultValue: defaultParams.originalColors,
      description: 'Use the original colors of the image',
      options: ['true', 'false'],
    },
    {
      name: 'inverted',
      type: 'boolean',
      defaultValue: defaultParams.inverted,
      description: 'Inverts the image luminance, doesn’t affect the color scheme',
      options: ['true', 'false'],
    },
    {
      name: 'size',
      type: 'number',
      min: 0,
      recommendedRange: [0.1, 120],
      defaultValue: defaultParams.size,
      description: 'Pixel size of dithering grid; linked to the screen space, not to the image box',
    },
    {
      name: 'colorSteps',
      type: 'number',
      min: 1,
      max: 7,
      step: 1,
      defaultValue: defaultParams.colorSteps,
      description: 'Number of colors to use (applies to both color modes)',
    },
    ...staticImageCommonParams.map((p): typeof p => (p.name === 'scale' ? { ...p, recommendedRange: [0.1, 4] } : p)),
  ],
};
