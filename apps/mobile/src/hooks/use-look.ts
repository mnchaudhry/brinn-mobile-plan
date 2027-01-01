import { useLookStore } from '@/stores/look-store';
import { useSettings } from './use-settings';

export const useLook = () => {
  const preview = useLookStore((state) => state.preview);
  const { settings, mascotColor } = useSettings();

  return { shape: preview?.shape ?? settings.mascot, color: preview?.color ?? mascotColor, wearing: settings.wearing };
};
