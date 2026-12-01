'use client';

import { useRef } from 'react';
import {
  createPlugin,
  useInputContext,
  useDrag,
  useTh,
  styled,
  Components,
  clamp,
  range,
  invertedRange,
} from 'leva/plugin';
import type { LevaInputProps } from 'leva/plugin';
import type { ShaderDef } from '@/shader-defs/shader-def-types';

type SliderInput = {
  value: number;
  min: number;
  max: number;
  step?: number;
  inputMin?: number;
  inputMax?: number;
  snaps?: number[];
};

type SliderSettings = {
  min: number;
  max: number;
  step: number;
  pad: number;
  inputMin: number;
  inputMax: number;
  snaps: number[];
};

const SNAP_DISTANCE_PX = 10;

const countDecimals = (n: number) => (String(n).split('.')[1] ?? '').length;

/** Leva hands a custom plugin only `value` when its input has that key, so the plugin input uses `initial` instead */
type PluginInput = Omit<SliderInput, 'value'> & { initial: number };

const sliderPlugin = createPlugin<PluginInput, number, SliderSettings>({
  normalize: ({ initial, min, max, step, inputMin = -Infinity, inputMax = Infinity, snaps = [] }) => {
    const _step = step ?? +(Math.abs(max - min) / 100).toPrecision(1);
    return {
      value: clamp(initial, inputMin, inputMax),
      settings: { min, max, step: _step, pad: countDecimals(_step), inputMin, inputMax, snaps },
    };
  },
  sanitize: (v: any, { inputMin, inputMax }: SliderSettings) => {
    const n = parseFloat(v);
    if (v === '' || isNaN(n)) throw Error('Invalid number');
    return clamp(n, inputMin, inputMax);
  },
  format: (v: any, { pad }: SliderSettings) => parseFloat(v).toFixed(pad),
  component: SliderComponent,
});

/** Leva number input whose text field can go past the slider range, with optional snap points on the slider */
export const slider = ({ value, ...settings }: SliderInput) => sliderPlugin({ initial: value, ...settings });

/**
 * Slider for a shader def param: the slider covers recommendedRange (or min/max),
 * the text input is capped only by the def's hard min/max
 */
export function levaSlider(
  def: ShaderDef,
  name: string,
  value: number,
  { step = 0.01, snaps }: { step?: number; snaps?: number[] } = {}
) {
  const param = def.params.find((p) => p.name === name);
  if (!param) {
    throw new Error(`levaSlider: "${name}" is not in the ${def.name} def`);
  }

  const [min, max] = param.recommendedRange ?? [param.min, param.max];
  if (min === undefined || max === undefined) {
    throw new Error(`levaSlider: "${name}" in the ${def.name} def has no range`);
  }

  return slider({ value, min, max, step: param.step ?? step, inputMin: param.min, inputMax: param.max, snaps });
}

function SliderComponent() {
  const props = useInputContext<LevaInputProps<number, SliderSettings>>();
  const { key: _key, ...numberProps } = props as typeof props & { key?: string };
  const { label, value, onUpdate, settings, id } = props;

  return (
    <Components.Row input>
      <Components.Label>{label}</Components.Label>
      <Grid>
        <Track value={value} onDrag={onUpdate} {...settings} />
        <Components.Number {...(numberProps as any)} id={id} label="value" innerLabelTrim={0} />
      </Grid>
    </Components.Row>
  );
}

function Track({
  value,
  min,
  max,
  step,
  pad,
  snaps,
  onDrag,
}: SliderSettings & { value: number; onDrag: (v: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const scrubberRef = useRef<HTMLDivElement>(null);
  const rangeWidth = useRef(0);
  const scrubberWidth = useTh('sizes', 'scrubberWidth');

  const bind = useDrag(({ event, first, xy: [x], movement: [mx], memo }) => {
    if (first) {
      const { width, left } = ref.current!.getBoundingClientRect();
      rangeWidth.current = width - parseFloat(scrubberWidth);
      memo =
        event?.target === scrubberRef.current ? clamp(value, min, max) : invertedRange((x - left) / width, min, max);
    }

    const raw = clamp(memo + invertedRange(mx / rangeWidth.current, 0, max - min), min, max);
    const snapDistance = (SNAP_DISTANCE_PX / rangeWidth.current) * (max - min);
    const nearest = snaps.reduce<number | null>(
      (best, s) =>
        Math.abs(raw - s) <= snapDistance && (best === null || Math.abs(raw - s) < Math.abs(raw - best)) ? s : best,
      null
    );

    onDrag(nearest ?? +(Math.round(raw / step) * step).toFixed(pad));
    return memo;
  });

  const pos = range(value, min, max);

  return (
    <TrackWrapper ref={ref} {...bind()}>
      {snaps
        .filter((s) => s >= min && s <= max)
        .map((s) => (
          <Tick
            key={s}
            style={{ left: `calc(${range(s, min, max)} * (100% - ${scrubberWidth}) + ${scrubberWidth} / 2)` }}
          />
        ))}
      <Rail>
        <Fill style={{ left: 0, right: `${(1 - pos) * 100}%` }} />
      </Rail>
      <Scrubber
        ref={scrubberRef}
        data-outside={value < min || value > max || undefined}
        style={{ left: `calc(${pos} * (100% - ${scrubberWidth}))` }}
      />
    </TrackWrapper>
  );
}

const Grid = styled('div', {
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'auto $sizes$numberInputMinWidth',
  columnGap: '$colGap',
  alignItems: 'center',
});

const TrackWrapper = styled('div', {
  position: 'relative',
  $flex: '',
  height: '100%',
  cursor: 'pointer',
  touchAction: 'none',
});

const Rail = styled('div', {
  position: 'relative',
  width: '100%',
  height: 2,
  borderRadius: '$xs',
  backgroundColor: '$elevation1',
});

const Fill = styled('div', {
  position: 'absolute',
  height: '100%',
  backgroundColor: '$accent2',
});

const Tick = styled('div', {
  position: 'absolute',
  top: 'calc(50% + $sizes$scrubberHeight / 2 - 4px)',
  width: 4,
  height: 4,
  transform: 'translateX(-50%)',
  borderRadius: '50%',
  backgroundColor: '$accent2',
  pointerEvents: 'none',
});

const Scrubber = styled('div', {
  'position': 'absolute',
  'width': '$scrubberWidth',
  'height': '$scrubberHeight',
  'borderRadius': '$xs',
  'boxShadow': '0 0 0 2px $colors$elevation2',
  'backgroundColor': '$accent2',
  'cursor': 'pointer',
  '$active': 'none $accent1',
  '$hover': 'none $accent3',
  '&[data-outside]': {
    opacity: 0.5,
  },
});
