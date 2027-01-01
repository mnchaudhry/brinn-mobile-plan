import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from '@/providers/theme-provider';
import { useAppShell } from './use-app-shell';

export const AppShell = () => {
  const { isLoaded, mode, color } = useAppShell();

  if (!isLoaded) return null;

  return (
    <ThemeProvider mode={mode} color={color}>
      <StatusBar style={mode === 'auto' ? 'auto' : mode === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
};
