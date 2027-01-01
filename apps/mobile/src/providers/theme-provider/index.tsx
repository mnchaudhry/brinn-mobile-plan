import { type PropsWithChildren } from 'react';
import { ThemeContext } from '@/theme/theme-context';
import { type ThemeMode } from '@/theme/theme.types';
import { useThemeProvider } from './use-theme-provider';

interface Props extends PropsWithChildren {
  mode: ThemeMode;
  color: string;
}

export const ThemeProvider = ({ mode, color, children }: Props) => {
  const { theme } = useThemeProvider({ mode, color });

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};
