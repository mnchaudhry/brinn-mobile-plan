import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { useStyles } from '@/theme/use-styles';
import { createFilterChipStyles } from './filter-chip.styles';

interface Props {
  title: string;
  count: number;
  isSelected: boolean;
  onPress: () => void;
}

export const FilterChip = ({ title, count, isSelected, onPress }: Props) => {
  const { styles } = useStyles(createFilterChipStyles);

  return (
    <PressableScale label={`${title}, ${count}`} onPress={onPress} accessibilityState={{ selected: isSelected }} hitSlop={6} style={[styles.chip, isSelected && styles.selected]}>
      <AppText variant="buttonSmall" style={styles.title}>
        {title}
      </AppText>
      <AppText variant="small" color="muted">
        {count}
      </AppText>
    </PressableScale>
  );
};
