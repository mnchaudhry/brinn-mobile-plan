import { useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';

export const useIsKeyboardOpen = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const isApple = Platform.OS === 'ios';
    const show = Keyboard.addListener(isApple ? 'keyboardWillShow' : 'keyboardDidShow', () => setIsOpen(true));
    const hide = Keyboard.addListener(isApple ? 'keyboardWillHide' : 'keyboardDidHide', () => setIsOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return isOpen;
};
