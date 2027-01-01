export interface BaseColors {
  page: string;
  surface: string;
  ink: string;
  onInk: string;
  muted: string;
  line: string;
  lineStrong: string;
  disabled: string;
  soft1: string;
  soft2: string;
  soft3: string;
  peach: string;
  pink: string;
  yellow: string;
  teal: string;
  violet: string;
  blue: string;
  pinkInk: string;
  violetInk: string;
  blueInk: string;
  amber: string;
  danger: string;
  overlay: string;
  hairline: string;
  waveform: string;
  dim: string;
  faint: string;
  calm: string;
  calmInk: string;
}

export interface AccentColors {
  accent: string;
  accentSoft: string;
  onAccent: string;
  accentStroke: string;
  accentDeep: string;
  wash0: string;
  wash1: string;
  wash2: string;
}

export interface ThemeColors extends BaseColors, AccentColors {}

export type ColorName = keyof ThemeColors;
