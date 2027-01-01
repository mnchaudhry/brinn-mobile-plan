import { Linking } from 'react-native';

export const useMessage = () => {
  const open = async (url: string) => {
    try {
      await Linking.openURL(url);
      return true;
    } catch {
      return false;
    }
  };

  const message = (phone: string) => open(`sms:${phone.replace(/\s/g, '')}`);

  const call = (phone: string) => open(`tel:${phone.replace(/\s/g, '')}`);

  return { message, call };
};
