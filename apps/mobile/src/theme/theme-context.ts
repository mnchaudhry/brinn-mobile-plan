import { createContext } from 'react';
import { DEFAULT_MASCOT_COLOR } from '@brinn/tokens/colors.constants';
import { createTheme } from './create-theme';
import { type Theme } from './theme.types';

export const ThemeContext = createContext<Theme>(createTheme({ color: DEFAULT_MASCOT_COLOR, isDark: false }));
