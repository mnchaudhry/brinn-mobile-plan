import { useEffect, useRef } from 'react';
import { AppState, BackHandler, Keyboard } from 'react-native';
import { useIsLocked } from '@/hooks/use-is-locked';
import { hasPhoneLock } from '@/lib/authenticate';
import { getWallMs } from '@/lib/clock';
import { useLockStore } from '@/stores/lock-store';
import { LOCK_AFTER_MS } from './app-shell.constants';

export const useAppLock = () => {
  const leftAt = useRef<number | null>(null);
  const isLocked = useIsLocked();
  const open = useLockStore((state) => state.open);
  const shut = useLockStore((state) => state.shut);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') leftAt.current = getWallMs();
      if (state !== 'active' || leftAt.current === null) return;
      // NOTE: the absolute value also locks when the phone's clock was turned back while away
      if (Math.abs(getWallMs() - leftAt.current) >= LOCK_AFTER_MS) shut();
      leftAt.current = null;
    });
    return () => subscription.remove();
  }, [shut]);

  useEffect(() => {
    if (!isLocked) return;
    Keyboard.dismiss();
    // NOTE: with no passcode left on the phone nothing could ever open the lock again
    void hasPhoneLock().then((hasLock) => {
      if (!hasLock) open();
    });
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => subscription.remove();
  }, [isLocked, open]);

  return { isLocked, open };
};
