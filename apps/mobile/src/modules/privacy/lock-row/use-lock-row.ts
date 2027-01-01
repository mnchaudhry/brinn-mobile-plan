import { useEffect, useState } from 'react';
import { updateSettings } from '@brinn/domain/actions/settings';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useSettings } from '@/hooks/use-settings';
import { authenticate } from '@/lib/authenticate';
import { getUnlockName } from '@/lib/authenticate/get-unlock-name';
import { useLockStore } from '@/stores/lock-store';
import { useStyles } from '@/theme/use-styles';
import { createLockRowStyles } from './lock-row.styles';

export const useLockRow = () => {
  const deps = useActionDeps();
  const { styles } = useStyles(createLockRowStyles);
  const { settings } = useSettings();
  const open = useLockStore((state) => state.open);
  const [name, setName] = useState('Face ID');

  const toggle = async () => {
    if (!settings.faceLock && (await authenticate('Lock Brinn')) !== 'passed') return;
    open();
    await updateSettings({ faceLock: !settings.faceLock }, deps);
  };

  useEffect(() => {
    void getUnlockName().then(setName);
  }, []);

  return { styles, title: `Lock with ${name}`, isOn: settings.faceLock, toggle: () => void toggle() };
};
