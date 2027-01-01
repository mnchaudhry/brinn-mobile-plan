import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { useStyles } from '@/theme/use-styles';
import { createWordChipStyles } from './word-chip.styles';

interface Props {
  word: string;
  onPress: () => void;
}

export const WordChip = ({ word, onPress }: Props) => {
  const { styles } = useStyles(createWordChipStyles);

  return (
    <PressableScale label={`Search for ${word}`} onPress={onPress} hitSlop={4} style={styles.chip}>
      <AppText variant="buttonSmall">{word}</AppText>
    </PressableScale>
  );
};
