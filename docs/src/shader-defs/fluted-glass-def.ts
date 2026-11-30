import { flutedGlassPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { staticImageCommonParams } from './common-param-def';

const defaultParams = flutedGlassPresets[0].params;

export const flutedGlassDef: ShaderDef = {
  name: 'Fluted Glass',
  description:
    'Fluted glass image filter transforms an image into streaked, ribbed distortions, giving a mix of clarity and obscurity.',
  params: [
    {
      name: 'colorBack',
      type: 'string',
      defaultValue: defaultParams.colorBack,
      isColor: true,
      description: 'Background color',
    },
    {
      name: 'colorShadow',
      type: 'string',
      defaultValue: defaultParams.colorShadow,
      isColor: true,
      description: 'Shadows color (needs shadows > 0)',
    },
    {
      name: 'colorHighlight',
      type: 'string',
      defaultValue: defaultParams.colorHighlight,
      isColor: true,
      description: 'Highlights color (needs highlights > 0)',
    },
    {
      name: 'image',
      type: 'HTMLImageElement | string',
      description: 'The image to use for the effect',
    },
    {
      name: 'shape',
      type: 'enum',
      defaultValue: defaultParams.shape,
      description: 'The shape of the grid',
      options: ['pattern', 'wave', 'lines', 'linesIrregular', 'zigzag'],
    },
    {
      name: 'distortionShape',
      type: 'enum',
      defaultValue: defaultParams.distortionShape,
      description: 'The shape of the distortion',
      options: ['prism', 'lens', 'contour', 'cascade', 'flat'],
    },
    {
      name: 'size',
      type: 'number',
      min: 0,
      step: 0.001,
      defaultValue: defaultParams.size,
      description: 'The size of the distortion shape grid',
    },
    {
      name: 'highlights',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.highlights,
      description: 'Thin strokes along distortion shape; useful for antialiasing on the small grid',
    },
    {
      name: 'shadows',
      type: 'number',
      min: 0,
      defaultValue: defaultParams.shadows,
      description:
        'A color gradient added over both image and background, following the distortion shape (needs colorShadow alpha > 0)',
    },
    {
      name: 'angle',
      type: 'number',
      defaultValue: defaultParams.angle,
      description: 'Direction of the grid relative to the image',
    },
    {
      name: 'distortion',
      type: 'number',
      min: 0,
      defaultValue: defaultParams.distortion,
      description: 'The power of distortion applied within each stripe',
    },
    {
      name: 'shift',
      type: 'number',
      defaultValue: defaultParams.shift,
      description: 'Texture shift in direction opposite to the grid (needs distortion > 0)',
    },
    {
      name: 'stretch',
      type: 'number',
      defaultValue: defaultParams.stretch,
      description: 'Extra distortion along the grid lines',
    },
    {
      name: 'blur',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.blur,
      description: 'One-directional blur over the image and extra blur around the edges',
    },
    {
      name: 'edges',
      type: 'number',
      min: 0,
      defaultValue: defaultParams.edges,
      description: 'Glass distortion and softness on the image edges',
    },
    {
      name: 'grainMixer',
      type: 'number',
      min: 0,
      defaultValue: defaultParams.grainMixer,
      description: 'Strength of grain distortion applied to the shapes’ edges (needs distortion > 0)',
    },
    {
      name: 'grainOverlay',
      type: 'number',
      min: 0,
      defaultValue: defaultParams.grainOverlay,
      description: 'Post-processing b/w grain overlay',
    },
    {
      name: 'marginLeft',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.marginLeft,
      description: 'Distance from the left edge to the effect',
    },
    {
      name: 'marginRight',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.marginRight,
      description: 'Distance from the right edge to the effect',
    },
    {
      name: 'marginTop',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.marginTop,
      description: 'Distance from the top edge to the effect',
    },
    {
      name: 'marginBottom',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: defaultParams.marginBottom,
      description: 'Distance from the bottom edge to the effect',
    },
    {
      name: 'margin',
      type: 'number',
      min: 0,
      max: 1,
      defaultValue: undefined,
      description:
        'Shorthand for marginLeft, marginRight, marginTop and marginBottom: sets all four at once, a side set on its own wins',
    },
    ...staticImageCommonParams,
  ],
};
