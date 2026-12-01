export interface ParamOption {
  name: string;
  description: string;
}

export interface ParamDef {
  name: string;
  type: string;
  min?: number;
  max?: number;
  step?: number;
  /** Values that give useful results, while min/max are the hard limits */
  recommendedRange?: [number, number];
  defaultValue?: unknown;
  description: string;
  options?: ParamOption[] | string[];
  isColor?: boolean;
}

export interface ShaderDef {
  name: string;
  hasHtmlInCanvasPage?: boolean;
  description: string;
  params: ParamDef[];
}
