import { KeyboardAvoidingView, type ViewProps } from 'react-native';
import { useIsKeyboardOpen } from '@/hooks/use-is-keyboard-open';

export const KeyboardSpace = (props: ViewProps) => {
  const isOpen = useIsKeyboardOpen();

  return <KeyboardAvoidingView behavior="padding" enabled={isOpen} {...props} />;
};
