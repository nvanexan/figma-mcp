import {describe, it, expect} from 'vitest';
import {colorToCSS, fillsToCSS} from '../../src/transformers/color.js';

describe('colorToCSS', () => {
  it('converts opaque red to hex', () => {
    expect(colorToCSS({r: 1, g: 0, b: 0, a: 1})).toBe('#ff0000');
  });

  it('converts opaque white to hex', () => {
    expect(colorToCSS({r: 1, g: 1, b: 1, a: 1})).toBe('#ffffff');
  });

  it('converts opaque black to hex', () => {
    expect(colorToCSS({r: 0, g: 0, b: 0, a: 1})).toBe('#000000');
  });

  it('converts semi-transparent color to rgba', () => {
    expect(colorToCSS({r: 1, g: 0, b: 0, a: 0.5})).toBe('rgba(255, 0, 0, 0.5)');
  });

  it('applies external opacity', () => {
    expect(colorToCSS({r: 1, g: 0, b: 0, a: 1}, 0.5)).toBe('rgba(255, 0, 0, 0.5)');
  });

  it('combines color alpha and external opacity', () => {
    expect(colorToCSS({r: 0, g: 0, b: 0, a: 0.5}, 0.5)).toBe('rgba(0, 0, 0, 0.25)');
  });

  it('handles fractional RGB values', () => {
    // r=0.5 → 128
    expect(colorToCSS({r: 0.5, g: 0.5, b: 0.5, a: 1})).toBe('#808080');
  });
});

describe('fillsToCSS', () => {
  it('returns solid fill as hex', () => {
    expect(
      fillsToCSS([{type: 'SOLID', color: {r: 1, g: 0, b: 0, a: 1}}]),
    ).toBe('#ff0000');
  });

  it('returns solid fill with opacity as rgba', () => {
    expect(
      fillsToCSS([{type: 'SOLID', color: {r: 1, g: 0, b: 0, a: 1}, opacity: 0.8}]),
    ).toBe('rgba(255, 0, 0, 0.8)');
  });

  it('skips invisible fills', () => {
    expect(
      fillsToCSS([
        {type: 'SOLID', visible: false, color: {r: 1, g: 0, b: 0, a: 1}},
        {type: 'SOLID', color: {r: 0, g: 1, b: 0, a: 1}},
      ]),
    ).toBe('#00ff00');
  });

  it('returns linear gradient', () => {
    const result = fillsToCSS([
      {
        type: 'GRADIENT_LINEAR',
        gradientStops: [
          {position: 0, color: {r: 1, g: 0, b: 0, a: 1}},
          {position: 1, color: {r: 0, g: 0, b: 1, a: 1}},
        ],
      },
    ]);
    expect(result).toBe('linear-gradient(#ff0000 0%, #0000ff 100%)');
  });

  it('returns undefined for empty fills', () => {
    expect(fillsToCSS([])).toBeUndefined();
  });

  it('returns undefined when all fills are invisible', () => {
    expect(
      fillsToCSS([{type: 'SOLID', visible: false, color: {r: 1, g: 0, b: 0, a: 1}}]),
    ).toBeUndefined();
  });
});
