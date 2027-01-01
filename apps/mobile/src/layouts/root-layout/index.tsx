import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DEFAULT_MASCOT_COLOR } from '@brinn/tokens/colors.constants';
import { ThemeProvider } from '@/providers/theme-provider';
import { useRootLayout } from './use-root-layout';

export const RootLayout = () => {
  const { isReady } = useRootLayout();

  if (!isReady) return null;

  return (
    <ThemeProvider mode="auto" color={DEFAULT_MASCOT_COLOR}>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
};
