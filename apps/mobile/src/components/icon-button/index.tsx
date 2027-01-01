import { type ColorName } from '@brinn/tokens/colors.types';
import { useStyles } from '@/theme/use-styles';
import { Icon } from '../icon';
import { type IconName } from '../icon/icon.types';
import { PressableScale } from '../pressable-scale';
import { createIconButtonStyles } from './icon-button.styles';

interface Props {
  icon: IconName;
  label: string;
  onPress: () => void;
  size?: number;
  iconSize?: number;
  strokeWidth?: number;
  color?: ColorName;
  background?: ColorName;
  isBordered?: boolean;
  isDisabled?: boolean;
}

export const IconButton = ({ icon, label, onPress, size = 40, iconSize = 22, strokeWidth, color, background, isBordered = true, isDisabled = false }: Props) => {
  const { styles, colors } = useStyles(createIconButtonStyles);

  return (
    <PressableScale
      label={label}
      onPress={onPress}
      disabled={isDisabled}
      hitSlop={Math.max(0, (44 - size) / 2)}
      style={[styles.button, { width: size, height: size }, isBordered && styles.bordered, background && { backgroundColor: colors[background] }]}
    >
      <Icon name={icon} size={iconSize} color={color} strokeWidth={strokeWidth} />
    </PressableScale>
  );
};
