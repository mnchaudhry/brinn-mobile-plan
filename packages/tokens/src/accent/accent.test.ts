import { describe, expect, it } from 'vitest';
import { DARK_COLORS, DEFAULT_LIGHT_ACCENT, LIGHT_COLORS, MASCOT_COLORS } from '../colors.constants';
import { deriveAccent, getContrast, mixColors, slidersToHex } from '.';

const CUSTOM_COLORS = [slidersToHex({ hue: 215, strength: 62, lightness: 90 }), slidersToHex({ hue: 215, strength: 62, lightness: 12 })];

describe('deriveAccent', () => {
  it('uses the literal tokens for the default colour in light', () => {
    expect(deriveAccent({ color: '#49A45A', isDark: false })).toEqual(DEFAULT_LIGHT_ACCENT);
  });

  it('matches the prototype for the default colour in dark', () => {
    expect(deriveAccent({ color: '#49A45A', isDark: true })).toEqual({
      accent: '#49A45A',
      accentSoft: '#dceee0',
      onAccent: '#0a0a0a',
      accentStroke: '#49A45A',
      accentDeep: '#3a8348',
      wash0: '#1d2a1f',
      wash1: '#203122',
      wash2: '#243c28',
    });
  });

  it.each(MASCOT_COLORS.flatMap((color) => [[color, false], [color, true]] satisfies [string, boolean][]))('keeps text on %s readable (dark: %s)', (color, isDark) => {
    const { accent, onAccent } = deriveAccent({ color, isDark });

    expect(getContrast(accent, onAccent)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([...MASCOT_COLORS, ...CUSTOM_COLORS])('keeps ink readable on the washes of %s', (color) => {
    const light = deriveAccent({ color, isDark: false });
    const dark = deriveAccent({ color, isDark: true });

    expect(getContrast(light.wash2, LIGHT_COLORS.ink)).toBeGreaterThanOrEqual(4.5);
    expect(getContrast(dark.wash2, DARK_COLORS.ink)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('mixColors', () => {
  it('returns the ends unchanged', () => {
    expect(mixColors('#102030', '#ffffff', 0)).toBe('#102030');
    expect(mixColors('#102030', '#ffffff', 1)).toBe('#ffffff');
  });
});

describe('slidersToHex', () => {
  it('converts hue, strength and lightness', () => {
    expect(slidersToHex({ hue: 0, strength: 100, lightness: 50 })).toBe('#ff0000');
    expect(slidersToHex({ hue: 120, strength: 100, lightness: 50 })).toBe('#00ff00');
    expect(slidersToHex({ hue: 200, strength: 0, lightness: 100 })).toBe('#ffffff');
  });
});
