import { halftoneCmykPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { staticImageCommonParams } from './common-param-def';

const defaultParams = halftoneCmykPresets[0].params;

export const halftoneCmykDef: ShaderDef = {
  name: 'Halftone CMYK',
  description: 'CMYK halftone printing effect with customizable dot patterns and ink colors for each channel',
  params: [
    {
      name: 'colorBack',
      type: 'string',
      defaultValue: defaultParams.colorBack,
      isColor: true,
      description: 'Background (paper) color',
    },
    {
      name: 'colorC',
      type: 'string',
      defaultValue: defaultParams.colorC,
      isColor: true,
      description: 'Cyan ink color (alpha controls layer transparency, not dot size)',
    },
    {
      name: 'colorM',
      type: 'string',
      defaultValue: defaultParams.colorM,
      isColor: true,
      description: 'Magenta ink color (alpha controls layer transparency, not dot size)',
    },
    {
      name: 'colorY',
      type: 'string',
      defaultValue: defaultParams.colorY,
      isColor: true,
      description: 'Yellow ink color (alpha controls layer transparency, not dot size)',
    },
    {
      name: 'colorK',
      type: 'string',
      defaultValue: defaultParams.colorK,
      isColor: true,
      description: 'Black ink color (alpha controls layer transparency, not dot size)',
    },
    {
      name: 'image',
      type: 'HTMLImageElement | string',
      description: 'The image to use for the effect',
    },
    {
      name: 'type',
      type: 'enum',
      defaultValue: defaultParams.type,
      description: 'Dot type style (dots and ink differ most at low softness)',
      options: ['dots', 'ink', 'sharp'],
    },
    {
      name: 'size',
      type: 'number',
      min: 0,
      defaultValue: defaultParams.size,
      description: 'Grid size (relative to image box)',
    },
    {
      name: 'gridNoise',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.gridNoise,
      description:
        'Displaces both dot positions and color sampling points (positions only with sharp type); naturally makes the background more visible',
    },
    {
      name: 'softness',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.softness,
      description: 'Dots edge softness',
    },
    {
      name: 'contrast',
      type: 'number',
      defaultValue: defaultParams.contrast,
      description: 'Input image contrast',
    },
    {
      name: 'gainC',
      type: 'number',
      min: -1,
      max: 1,
      defaultValue: defaultParams.gainC,
      description: 'Proportional cyan gain that enhances existing dots (needs colorC alpha > 0)',
    },
    {
      name: 'gainM',
      type: 'number',
      min: -1,
      max: 1,
      defaultValue: defaultParams.gainM,
      description: 'Proportional magenta gain that enhances existing dots (needs colorM alpha > 0)',
    },
    {
      name: 'gainY',
      type: 'number',
      min: -1,
      max: 1,
      defaultValue: defaultParams.gainY,
      description: 'Proportional yellow gain that enhances existing dots (needs colorY alpha > 0)',
    },
    {
      name: 'gainK',
      type: 'number',
      min: -1,
      max: 1,
      defaultValue: defaultParams.gainK,
      description: 'Proportional black gain that enhances existing dots (needs colorK alpha > 0)',
    },
    {
      name: 'floodC',
      type: 'number',
      defaultValue: defaultParams.floodC,
      description: 'Uniform cyan flood applied to all dots (needs colorC alpha > 0)',
    },
    {
      name: 'floodM',
      type: 'number',
      defaultValue: defaultParams.floodM,
      description: 'Uniform magenta flood applied to all dots (needs colorM alpha > 0)',
    },
    {
      name: 'floodY',
      type: 'number',
      defaultValue: defaultParams.floodY,
      description: 'Uniform yellow flood applied to all dots (needs colorY alpha > 0)',
    },
    {
      name: 'floodK',
      type: 'number',
      defaultValue: defaultParams.floodK,
      description: 'Uniform black flood applied to all dots (needs colorK alpha > 0)',
    },
    {
      name: 'grainMixer',
      type: 'number',
      min: 0,
      defaultValue: defaultParams.grainMixer,
      description: 'Strength of grain disturbing dots shape',
    },
    {
      name: 'grainOverlay',
      type: 'number',
      min: 0,
      defaultValue: defaultParams.grainOverlay,
      description: 'Post-processing b/w grain overlay',
    },
    {
      name: 'grainSize',
      type: 'number',
      min: 0,
      defaultValue: defaultParams.grainSize,
      description:
        'Size of grain texture, applied to both grain and overlay (relative to image box), needs grainMixer or grainOverlay > 0',
    },
    ...staticImageCommonParams,
  ],
};
