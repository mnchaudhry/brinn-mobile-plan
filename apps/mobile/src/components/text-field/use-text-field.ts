import { useRef } from 'react';
import { type TextInput } from 'react-native';
import { lookAt } from '@/lib/gaze';
import { useStyles } from '@/theme/use-styles';
import { createTextFieldStyles } from './text-field.styles';

export const useTextField = () => {
  const inputRef = useRef<TextInput>(null);
  const { styles, colors } = useStyles(createTextFieldStyles);

  const attract = () => inputRef.current?.measureInWindow((x, y, width, height) => lookAt(x + width / 2, y + height / 2));

  return { inputRef, styles, colors, attract };
};
