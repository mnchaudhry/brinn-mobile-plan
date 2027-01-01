import { type ThemeColors } from '@brinn/tokens/colors.types';

export interface Theme {
  colors: ThemeColors;
  isDark: boolean;
}

export type ThemeMode = 'light' | 'dark' | 'auto';
