import { useEffect } from 'react';
import { toHsla } from './color-utils';

const isColorString = (value: unknown): value is string =>
  typeof value === 'string' && /^(#|rgba?\(|hsla?\()/i.test(value);

/** Presets store colors as hex while Leva returns hsl strings, so colors are compared in one format */
const isSameValue = (presetValue: unknown, levaValue: unknown): boolean => {
  if (Array.isArray(presetValue) && Array.isArray(levaValue)) {
    return presetValue.length === levaValue.length && presetValue.every((value, i) => isSameValue(value, levaValue[i]));
  }

  if (isColorString(presetValue) && isColorString(levaValue)) {
    return toHsla(presetValue) === toHsla(levaValue);
  }

  return presetValue === levaValue;
};

/**
 * Marks the button of the preset that matches the current Leva values with `data-selected-preset`.
 * Only params that have a Leva control are compared, the same ones a preset button sets,
 * so pass the colors along with the params on pages that use them.
 */
export const usePresetHighlight = (presets: { name: string; params: object }[], levaValues: Record<string, unknown>) => {
  const selectedPreset = presets.find(({ params }) =>
    Object.entries(params).every(
      ([key, value]) => levaValues[key] === undefined || isSameValue(value, levaValues[key])
    )
  )?.name;

  useEffect(() => {
    const container = document.querySelector('[data-leva-container]');
    if (!container) {
      return;
    }

    const markSelectedButton = () => {
      container.querySelectorAll('button').forEach((button) => {
        const isSelected = button.textContent === selectedPreset;
        if (button.hasAttribute('data-selected-preset') !== isSelected) {
          button.toggleAttribute('data-selected-preset', isSelected);
        }
      });
    };

    markSelectedButton();

    // Leva renders its buttons after the page mounts and re-creates them when a folder is toggled
    const observer = new MutationObserver(markSelectedButton);
    observer.observe(container, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [selectedPreset]);
};
