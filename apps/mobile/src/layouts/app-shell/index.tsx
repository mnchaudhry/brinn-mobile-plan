import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AddSheet } from '@/modules/add-sheet';
import { LockScreen } from '@/modules/lock';
import { ThemeProvider } from '@/providers/theme-provider';
import { APP_SHELL_STYLES } from './app-shell.constants';
import { useAppShell } from './use-app-shell';

export const AppShell = () => {
  const { isLoaded, mode, color, isDark, followTouch, isLocked, openLock } = useAppShell();

  return isLoaded ? (
    <ThemeProvider mode={mode} color={color}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <GestureHandlerRootView style={APP_SHELL_STYLES.fill} onTouchStart={followTouch} onTouchMove={followTouch}>
        <View style={APP_SHELL_STYLES.fill} accessibilityElementsHidden={isLocked} importantForAccessibility={isLocked ? 'no-hide-descendants' : 'auto'}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Protected guard={__DEV__}>
              <Stack.Screen name="gallery" />
            </Stack.Protected>
          </Stack>
        </View>
        <AddSheet />
        {isLocked ? <LockScreen onUnlock={openLock} /> : null}
      </GestureHandlerRootView>
    </ThemeProvider>
  ) : null;
};
