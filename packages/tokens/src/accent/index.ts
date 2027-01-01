import { DEFAULT_LIGHT_ACCENT, DEFAULT_MASCOT_COLOR } from '../colors.constants';
import { type AccentColors } from '../colors.types';
import { ACCENT_INK, BLACK, DARK_BACKDROP, DARK_WASH, DARK_WASH_BASE, LIGHT_BACKDROP, LIGHT_WASH, MIX_STEP, WHITE } from './accent.constants';
import { type AccentInput, type ColorSliders, type Rgb } from './accent.types';

const toRgb = (hex: string): Rgb => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];

const toHexPart = (value: number) => Math.round(value).toString(16).padStart(2, '0');

const toLinear = (channel: number) => {
  const value = channel / 255;
  return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
};

export const mixColors = (from: string, to: string, amount: number) => {
  const [r1, g1, b1] = toRgb(from);
  const [r2, g2, b2] = toRgb(to);
  return `#${toHexPart(r1 + (r2 - r1) * amount)}${toHexPart(g1 + (g2 - g1) * amount)}${toHexPart(b1 + (b2 - b1) * amount)}`;
};

export const getLuminance = (hex: string) => {
  const [r, g, b] = toRgb(hex);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
};

export const getContrast = (first: string, second: string) => {
  const a = getLuminance(first);
  const b = getLuminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

export const mixUntilContrast = (color: string, target: string, backdrop: string, minimum: number) => {
  let result = color;
  for (let amount = MIX_STEP; getContrast(result, backdrop) < minimum && amount <= 1; amount += MIX_STEP) {
    result = mixColors(color, target, amount);
  }
  return result;
};

export const deriveAccent = ({ color, isDark }: AccentInput): AccentColors => {
  if (!isDark && color.toUpperCase() === DEFAULT_MASCOT_COLOR) return DEFAULT_LIGHT_ACCENT;

  const accent = isDark ? mixUntilContrast(color, WHITE, DARK_BACKDROP, 2.4) : color;
  const base = isDark ? DARK_WASH_BASE : WHITE;
  const wash = isDark ? DARK_WASH : LIGHT_WASH;

  return {
    accent,
    accentSoft: mixColors(WHITE, accent, 0.19),
    onAccent: getContrast(accent, ACCENT_INK) >= 4.5 ? ACCENT_INK : WHITE,
    accentStroke: isDark ? mixUntilContrast(accent, WHITE, DARK_BACKDROP, 3) : mixUntilContrast(accent, BLACK, LIGHT_BACKDROP, 2.85),
    accentDeep: mixUntilContrast(accent, BLACK, WHITE, 4.6),
    wash0: mixColors(base, accent, wash.wash0),
    wash1: mixColors(base, accent, wash.wash1),
    wash2: mixColors(base, accent, wash.wash2),
  };
};

export const slidersToHex = ({ hue, strength, lightness }: ColorSliders) => {
  const saturation = strength / 100;
  const light = lightness / 100;
  const chroma = saturation * Math.min(light, 1 - light);
  const channel = (offset: number) => {
    const position = (offset + hue / 30) % 12;
    return toHexPart((light - chroma * Math.max(-1, Math.min(position - 3, 9 - position, 1))) * 255);
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`;
};
