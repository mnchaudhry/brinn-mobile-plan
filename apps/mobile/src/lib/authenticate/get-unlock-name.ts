import { AuthenticationType, isEnrolledAsync, supportedAuthenticationTypesAsync } from 'expo-local-authentication';
import { Platform } from 'react-native';

export const getUnlockName = async () => {
  if (!(await isEnrolledAsync())) return 'your passcode';
  const types = await supportedAuthenticationTypesAsync();
  if (Platform.OS === 'ios') return types.includes(AuthenticationType.FACIAL_RECOGNITION) ? 'Face ID' : 'Touch ID';
  return types.includes(AuthenticationType.FINGERPRINT) ? 'your fingerprint' : 'your face';
};
