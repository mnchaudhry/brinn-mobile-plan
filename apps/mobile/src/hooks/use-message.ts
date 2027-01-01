import { Linking } from 'react-native';

export const useMessage = () => {
  const message = (phone: string) => void Linking.openURL(`sms:${phone.replace(/\s/g, '')}`);

  const call = (phone: string) => void Linking.openURL(`tel:${phone.replace(/\s/g, '')}`);

  return { message, call };
};
