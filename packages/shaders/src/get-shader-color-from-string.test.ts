import { expect, test, describe } from 'bun:test';
import { getShaderColorFromString } from './get-shader-color-from-string.js';

describe('getShaderColorFromString', () => {
  // Test array inputs
  test('handles 3-number array input', () => {
    expect(getShaderColorFromString([0.5, 0.2, 0.7])).toEqual([0.5, 0.2, 0.7, 1]);
  });

  test('handles 4-number array input', () => {
    expect(getShaderColorFromString([0.5, 0.2, 0.7, 0.8])).toEqual([0.5, 0.2, 0.7, 0.8]);
  });

  // Test hex inputs
  test('handles 3-digit hex', () => {
    expect(getShaderColorFromString('#f00')).toEqual([1, 0, 0, 1]);
  });

  test('handles 6-digit hex', () => {
    expect(getShaderColorFromString('#ff0000')).toEqual([1, 0, 0, 1]);
  });

  test('handles 8-digit hex with alpha', () => {
    expect(getShaderColorFromString('#ff0000cc')).toEqual([1, 0, 0, 0.8]);
  });

  // Test RGB inputs
  test('handles rgb() format', () => {
    expect(getShaderColorFromString('rgb(255, 0, 0)')).toEqual([1, 0, 0, 1]);
  });

  test('handles rgba() format', () => {
    expect(getShaderColorFromString('rgba(255, 0, 0, 0.5)')).toEqual([1, 0, 0, 0.5]);
  });

  test('handles spaces in rgb format', () => {
    expect(getShaderColorFromString('rgb( 255 , 0 , 0 )')).toEqual([1, 0, 0, 1]);
  });

  // Test HSL inputs
  test('handles hsl() format', () => {
    expect(getShaderColorFromString('hsl(0, 100%, 50%)')).toEqual([1, 0, 0, 1]);
  });

  test('handles hsla() format', () => {
    expect(getShaderColorFromString('hsla(0, 100%, 50%, 0.5)')).toEqual([1, 0, 0, 0.5]);
  });

  test('handles decimal rgb and hsl values', () => {
    expect(getShaderColorFromString('rgb(127.5, 0, 255)')).toEqual([0.5, 0, 1, 1]);
    expect(getShaderColorFromString('hsl(120.5, 100%, 50%)')[1]).toBe(1);
    expect(getShaderColorFromString('hsla(0, 100%, 50%, .5)')).toEqual([1, 0, 0, 0.5]);
  });

  test('handles space separated rgb and hsl with slash alpha', () => {
    expect(getShaderColorFromString('rgb(255 0 0)')).toEqual([1, 0, 0, 1]);
    expect(getShaderColorFromString('rgb(255 0 0 / 0.5)')).toEqual([1, 0, 0, 0.5]);
    expect(getShaderColorFromString('hsl(0deg 100% 50% / 50%)')).toEqual([1, 0, 0, 0.5]);
  });

  test('handles percentage alpha', () => {
    expect(getShaderColorFromString('rgba(255, 0, 0, 25%)')).toEqual([1, 0, 0, 0.25]);
  });

  test('wraps hue values outside 0-360', () => {
    expect(getShaderColorFromString('hsl(720, 100%, 50%)')).toEqual([1, 0, 0, 1]);
    expect(getShaderColorFromString('hsl(-240, 100%, 50%)')).toEqual(getShaderColorFromString('hsl(120, 100%, 50%)'));
  });

  // Test edge cases
  test('handles undefined input', () => {
    expect(getShaderColorFromString(undefined)).toEqual([0.5, 0.5, 0.5, 1]);
  });

  test('handles invalid color string', () => {
    expect(getShaderColorFromString('not-a-color')).toEqual([0.5, 0.5, 0.5, 1]);
  });

  test('handles 4-digit hex with alpha', () => {
    expect(getShaderColorFromString('#ff0c')).toEqual([1, 1, 0, 0.8]);
  });

  test('returns fallback for hex with invalid characters', () => {
    expect(getShaderColorFromString('#gggggg')).toEqual([0.5, 0.5, 0.5, 1]);
  });

  test('returns fallback for hex with invalid length', () => {
    expect(getShaderColorFromString('#12345')).toEqual([0.5, 0.5, 0.5, 1]);
    expect(getShaderColorFromString('#ff')).toEqual([0.5, 0.5, 0.5, 1]);
  });

  test('returns fallback for malformed rgb/hsl', () => {
    expect(getShaderColorFromString('rgb(nope)')).toEqual([0.5, 0.5, 0.5, 1]);
    expect(getShaderColorFromString('hsl(nope)')).toEqual([0.5, 0.5, 0.5, 1]);
  });

  // Test color value ranges
  test('normalizes RGB values to 0-1 range', () => {
    expect(getShaderColorFromString('rgb(127, 127, 127)')).toEqual([
      0.4980392156862745, 0.4980392156862745, 0.4980392156862745, 1,
    ]);
  });

  test('clamps alpha values to 0-1 range', () => {
    expect(getShaderColorFromString('rgba(273, 800, 8000, 1.5)')).toEqual([1, 1, 1, 1]);
    // Note negative values aren't valid and we just let them be undefined behavior
  });
});
