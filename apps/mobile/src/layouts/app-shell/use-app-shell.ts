import { useSettings } from '@/hooks/use-settings';
import { useDataStore } from '@/stores/data-store';
import { useLookStore } from '@/stores/look-store';

export const useAppShell = () => {
  const isLoaded = useDataStore((state) => state.isLoaded);
  const preview = useLookStore((state) => state.preview);
  const { settings, mascotColor } = useSettings();

  return { isLoaded, mode: settings.themeMode, color: preview?.color ?? mascotColor };
};
