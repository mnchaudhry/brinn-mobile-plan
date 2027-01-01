import { type GestureResponderEvent, useColorScheme } from 'react-native';
import { useLook } from '@/hooks/use-look';
import { lookAt } from '@/lib/gaze';
import { useDataStore } from '@/stores/data-store';
import { useAppLock } from './use-app-lock';

export const useAppShell = () => {
  const isLoaded = useDataStore((state) => state.isLoaded);
  const mode = useDataStore((state) => state.settings.themeMode);
  const { color } = useLook();
  const systemScheme = useColorScheme();
  const { isLocked, open } = useAppLock();
  const isDark = mode === 'auto' ? systemScheme === 'dark' : mode === 'dark';

  const followTouch = ({ nativeEvent }: GestureResponderEvent) => lookAt(nativeEvent.pageX, nativeEvent.pageY);

  return { isLoaded, mode, color, isDark, followTouch, isLocked, openLock: open };
};
