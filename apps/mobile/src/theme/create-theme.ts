import { deriveAccent } from '@brinn/tokens/accent/index';
import { DARK_COLORS, LIGHT_COLORS } from '@brinn/tokens/colors.constants';
import { type Theme } from './theme.types';

export const createTheme = ({ color, isDark }: { color: string; isDark: boolean }): Theme => ({
  colors: { ...(isDark ? DARK_COLORS : LIGHT_COLORS), ...deriveAccent({ color, isDark }) },
  isDark,
});
