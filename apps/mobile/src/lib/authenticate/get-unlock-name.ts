import { AuthenticationType, isEnrolledAsync, supportedAuthenticationTypesAsync } from 'expo-local-authentication';
import { Platform } from 'react-native';
import { PASSCODE_NAME } from './authenticate.constants';

export const getUnlockName = async () => {
  if (!(await isEnrolledAsync())) return PASSCODE_NAME;
  const types = await supportedAuthenticationTypesAsync();
  if (Platform.OS === 'ios') return types.includes(AuthenticationType.FACIAL_RECOGNITION) ? 'Face ID' : 'Touch ID';
  return types.includes(AuthenticationType.FINGERPRINT) ? 'your fingerprint' : 'your face';
};
