import { useStyles } from '@/theme/use-styles';
import { AppText } from '../app-text';
import { PressableScale } from '../pressable-scale';
import { createChipStyles } from './chip.styles';

interface Props {
  title: string;
  isSelected: boolean;
  onPress: () => void;
  isWide?: boolean;
  label?: string;
}

export const Chip = ({ title, isSelected, onPress, isWide = false, label = title }: Props) => {
  const { styles } = useStyles(createChipStyles);

  return (
    <PressableScale
      label={label}
      onPress={onPress}
      accessibilityState={{ selected: isSelected }}
      hitSlop={2}
      style={[styles.chip, isWide ? styles.wide : styles.hugging, isSelected && styles.selected]}
    >
      <AppText variant="buttonSmall" numberOfLines={1} maxFontSizeMultiplier={1.15} style={isSelected && styles.selectedText}>
        {title}
      </AppText>
    </PressableScale>
  );
};
