import { voronoiPresets } from '@paper-design/shaders-react';
import type { ShaderDef } from './shader-def-types';
import { animatedCommonParams } from './common-param-def';

const defaultParams = voronoiPresets[0].params;

export const voronoiDef: ShaderDef = {
  name: 'Voronoi',
  description: 'Anti-aliased animated Voronoi pattern with smooth and customizable edges.',
  params: [
    {
      name: 'colors',
      type: 'string[]',
      defaultValue: [],
      isColor: true,
      description: 'Base cell colors (up to 5)',
    },
    {
      name: 'colorGlow',
      type: 'string',
      defaultValue: defaultParams.colorGlow,
      isColor: true,
      description: 'Color tint for the radial inner shadow effect inside cells (needs glow > 0)',
    },
    {
      name: 'colorGap',
      type: 'string',
      defaultValue: defaultParams.colorGap,
      isColor: true,
      description: 'Color used for cell borders/gaps',
    },
    {
      name: 'stepsPerColor',
      type: 'number',
      min: 1,
      max: 5,
      step: 1,
      defaultValue: defaultParams.stepsPerColor,
      description:
        'Number of extra colors between base colors (1 = N color palette, 2 = 2×N color palette, 3 = 3×N color palette, etc), needs 2+ colors',
    },
    {
      name: 'glow',
      type: 'number',
      min: 0,
      recommendedRange: [0, 1],
      defaultValue: defaultParams.glow,
      description: 'Strength of the radial inner shadow inside cells (needs colorGlow alpha > 0)',
    },
    {
      name: 'gap',
      type: 'number',
      min: 0,
      recommendedRange: [0, 0.1],
      defaultValue: defaultParams.gap,
      description: 'Width of the border/gap between cells',
    },
    {
      name: 'distortion',
      type: 'number',
      min: 0,
      max: 0.5,
      defaultValue: defaultParams.distortion,
      description: 'Strength of noise-driven displacement of cell centers',
    },
    ...animatedCommonParams.map((p): typeof p =>
      p.name === 'speed'
        ? { ...p, recommendedRange: [0, 10] }
        : p.name === 'scale'
          ? { ...p, recommendedRange: [0.01, 10] }
          : p
    ),
  ],
};
