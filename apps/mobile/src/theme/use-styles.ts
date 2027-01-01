import { useMemo } from 'react';
import { type Theme } from './theme.types';
import { useTheme } from './use-theme';

export const useStyles = <Styles>(createStyles: (theme: Theme) => Styles) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [createStyles, theme]);

  return { styles, colors: theme.colors, isDark: theme.isDark };
};
