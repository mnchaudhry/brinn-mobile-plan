import { Text, type TextProps } from 'react-native';
import { type ColorName } from '@brinn/tokens/colors.types';
import { MAX_FONT_SCALE, TEXT } from '@brinn/tokens/type.constants';
import { useTheme } from '@/theme/use-theme';

interface Props extends TextProps {
  variant?: keyof typeof TEXT;
  color?: ColorName;
  isHeading?: boolean;
}

export const AppText = ({ variant = 'body', color = 'ink', isHeading = false, style, ...props }: Props) => {
  const { colors } = useTheme();

  return <Text maxFontSizeMultiplier={MAX_FONT_SCALE} accessibilityRole={isHeading ? 'header' : undefined} style={[TEXT[variant], { color: colors[color] }, style]} {...props} />;
};
