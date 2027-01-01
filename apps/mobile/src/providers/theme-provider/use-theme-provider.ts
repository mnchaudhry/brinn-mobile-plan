import { useEffect, useMemo } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import { createTheme } from '@/theme/create-theme';
import { type ThemeMode } from '@/theme/theme.types';

export const useThemeProvider = ({ mode, color }: { mode: ThemeMode; color: string }) => {
  const systemScheme = useColorScheme();
  const isDark = mode === 'auto' ? systemScheme === 'dark' : mode === 'dark';
  const theme = useMemo(() => createTheme({ color, isDark }), [color, isDark]);

  useEffect(() => {
    Appearance.setColorScheme(mode === 'auto' ? null : mode);
  }, [mode]);

  return { theme };
};
