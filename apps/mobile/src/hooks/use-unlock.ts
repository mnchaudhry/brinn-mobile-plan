import { useEffect, useState } from 'react';
import { authenticate } from '@/lib/authenticate';
import { PASSCODE_NAME } from '@/lib/authenticate/authenticate.constants';
import { type AuthOutcome } from '@/lib/authenticate/authenticate.types';
import { getUnlockName } from '@/lib/authenticate/get-unlock-name';

const MESSAGES: Record<AuthOutcome, string> = { passed: '', refused: 'That didn’t work. Try again.', unavailable: 'Set a passcode on your phone to open this.' };

export const useUnlock = ({ reason, onUnlock }: { reason: string; onUnlock: () => void }) => {
  const [name, setName] = useState('Face ID');
  const [isChecking, setIsChecking] = useState(false);
  const [message, setMessage] = useState('');

  const unlock = async () => {
    if (isChecking) return;
    setMessage('');
    setIsChecking(true);
    const outcome = await authenticate(reason);
    setIsChecking(false);
    setMessage(MESSAGES[outcome]);
    if (outcome === 'passed') onUnlock();
  };

  useEffect(() => {
    void getUnlockName().then(setName);
  }, []);

  return { hasPasscodeChoice: name !== PASSCODE_NAME, buttonText: isChecking ? 'Checking it’s you' : `Unlock with ${name}`, message, unlock: () => void unlock() };
};
