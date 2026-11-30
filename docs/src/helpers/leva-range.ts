import type { ShaderDef } from '@/shader-defs/shader-def-types';

/** Leva slider settings for a number param, read from its shader def so the ranges live in one place */
export function levaRange(def: ShaderDef, name: string, step = 0.01) {
  const param = def.params.find((p) => p.name === name);
  if (!param) {
    throw new Error(`levaRange: "${name}" is not in the ${def.name} def`);
  }

  const [min, max] = param.recommendedRange ?? [param.min, param.max];
  if (min === undefined || max === undefined) {
    throw new Error(`levaRange: "${name}" in the ${def.name} def has no range`);
  }

  return { min, max, step: param.step ?? step };
}
