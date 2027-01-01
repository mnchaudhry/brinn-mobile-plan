export interface AccentInput {
  color: string;
  isDark: boolean;
}

export interface ColorSliders {
  hue: number;
  strength: number;
  lightness: number;
}

export type Rgb = readonly [number, number, number];
