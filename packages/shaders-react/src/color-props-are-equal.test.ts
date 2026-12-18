import { expect, test, describe } from 'bun:test';
import { colorPropsAreEqual } from './color-props-are-equal.js';

describe('colorPropsAreEqual', () => {
  test('returns true for equal props with equal colors arrays', () => {
    expect(colorPropsAreEqual({ speed: 1, colors: ['#fff', '#000'] }, { speed: 1, colors: ['#fff', '#000'] })).toBe(
      true
    );
  });

  test('returns false for a different value on the same key', () => {
    expect(colorPropsAreEqual({ speed: 1 }, { speed: 2 })).toBe(false);
  });

  test('returns false for different colors', () => {
    expect(colorPropsAreEqual({ colors: ['#fff'] }, { colors: ['#000'] })).toBe(false);
  });

  test('returns false for different key counts', () => {
    expect(colorPropsAreEqual({ speed: 1 }, { speed: 1, scale: 2 })).toBe(false);
  });

  test('returns false when an undefined key is missing from next props and another key replaces it', () => {
    expect(colorPropsAreEqual({ speed: 1, scale: undefined }, { speed: 1, rotation: 5 })).toBe(false);
  });

  test('returns false when the only undefined key is missing from next props', () => {
    expect(colorPropsAreEqual({ scale: undefined }, { scale2: 3 })).toBe(false);
  });

  test('returns false when colors is undefined in prev props but missing from next props', () => {
    expect(colorPropsAreEqual({ colors: undefined }, { speed: 1 })).toBe(false);
  });

  test('returns true when both props have the same undefined key', () => {
    expect(colorPropsAreEqual({ speed: 1, scale: undefined }, { speed: 1, scale: undefined })).toBe(true);
  });
});
