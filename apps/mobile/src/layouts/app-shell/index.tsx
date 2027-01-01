import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AddSheet } from '@/modules/add-sheet';
import { ThemeProvider } from '@/providers/theme-provider';
import { useAppShell } from './use-app-shell';

export const AppShell = () => {
  const { isLoaded, mode, color, isDark, followTouch } = useAppShell();

  return isLoaded ? (
    <ThemeProvider mode={mode} color={color}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <GestureHandlerRootView style={{ flex: 1 }} onTouchStart={followTouch} onTouchMove={followTouch}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Protected guard={__DEV__}>
            <Stack.Screen name="gallery" />
          </Stack.Protected>
        </Stack>
        <AddSheet />
      </GestureHandlerRootView>
    </ThemeProvider>
  ) : null;
};
