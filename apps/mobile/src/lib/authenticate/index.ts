import { authenticateAsync, getEnrolledLevelAsync, SecurityLevel } from 'expo-local-authentication';
import { type AuthOutcome } from './authenticate.types';

export const hasPhoneLock = async () => (await getEnrolledLevelAsync()) !== SecurityLevel.NONE;

export const authenticate = async (promptMessage: string): Promise<AuthOutcome> => {
  if (!(await hasPhoneLock())) return 'unavailable';
  const { success } = await authenticateAsync({ promptMessage, cancelLabel: 'Cancel', fallbackLabel: 'Use passcode' });
  return success ? 'passed' : 'refused';
};
