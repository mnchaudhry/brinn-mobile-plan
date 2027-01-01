import { View } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { AppText } from '../app-text';
import { Icon } from '../icon';
import { PressableScale } from '../pressable-scale';
import { createCheckRowStyles } from './check-row.styles';

interface Props {
  title: string;
  note?: string;
  isDone: boolean;
  onToggle: () => void;
  isLast?: boolean;
}

export const CheckRow = ({ title, note, isDone, onToggle, isLast = false }: Props) => {
  const { styles } = useStyles(createCheckRowStyles);

  return (
    <PressableScale role="checkbox" label={note ? `${title}. ${note}` : title} accessibilityState={{ checked: isDone }} onPress={onToggle} style={[styles.row, !isLast && styles.divided]}>
      <View style={[styles.circle, isDone && styles.done]}>{isDone ? <Icon name="check" size={17} strokeWidth={2.6} color="onAccent" /> : null}</View>
      <View style={styles.words}>
        <AppText variant="label" color={isDone ? 'muted' : 'ink'} style={isDone && styles.struck}>
          {title}
        </AppText>
        {note ? (
          <AppText variant="note" color="muted">
            {note}
          </AppText>
        ) : null}
      </View>
    </PressableScale>
  );
};
