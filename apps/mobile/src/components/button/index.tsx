import { type StyleProp, type ViewStyle } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { AppText } from '../app-text';
import { Icon } from '../icon';
import { type IconName } from '../icon/icon.types';
import { PressableScale } from '../pressable-scale';
import { BUTTON_TEXT_COLORS } from './button.constants';
import { createButtonStyles } from './button.styles';
import { type ButtonVariant } from './button.types';

interface Props {
  title: string;
  onPress: () => void;
  label?: string;
  variant?: ButtonVariant;
  icon?: IconName;
  isSmall?: boolean;
  isDisabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Button = ({ title, onPress, label = title, variant = 'primary', icon, isSmall = false, isDisabled = false, style }: Props) => {
  const { styles } = useStyles(createButtonStyles);
  const color = BUTTON_TEXT_COLORS[variant];

  return (
    <PressableScale
      label={label}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityState={{ disabled: isDisabled }}
      hitSlop={isSmall ? 4 : undefined}
      style={[styles.button, styles[variant], isSmall && styles.small, isDisabled && styles.disabled, style]}
    >
      {icon ? <Icon name={icon} size={21} color={color} /> : null}
      <AppText variant={isSmall ? 'buttonSmall' : 'button'} color={color} style={variant === 'ghost' && styles.underlined}>
        {title}
      </AppText>
    </PressableScale>
  );
};
