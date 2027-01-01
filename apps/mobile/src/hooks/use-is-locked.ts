import { useDataStore } from '@/stores/data-store';
import { useLockStore } from '@/stores/lock-store';

export const useIsLocked = () => {
  const isOn = useDataStore((state) => state.settings.faceLock);
  const isOpen = useLockStore((state) => state.isOpen);

  return isOn && !isOpen;
};
