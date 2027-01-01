import { TextInput, type TextInputProps } from 'react-native';
import { MAX_FONT_SCALE } from '@brinn/tokens/type.constants';
import { useTextField } from './use-text-field';

interface Props extends TextInputProps {
  label: string;
  isBare?: boolean;
}

export const TextField = ({ label, isBare = false, style, onChangeText, multiline, ...props }: Props) => {
  const { inputRef, styles, colors, attract } = useTextField();

  return (
    <TextInput
      ref={inputRef}
      accessibilityLabel={label}
      maxFontSizeMultiplier={MAX_FONT_SCALE}
      placeholderTextColor={colors.muted}
      selectionColor={colors.accentStroke}
      cursorColor={colors.accentStroke}
      onFocus={attract}
      onChangeText={(text) => {
        attract();
        onChangeText?.(text);
      }}
      multiline={multiline}
      style={[styles.input, multiline && styles.area, !isBare && styles.boxed, style]}
      {...props}
    />
  );
};
