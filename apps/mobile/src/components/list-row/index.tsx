import { type ReactNode } from 'react';
import { View } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { AppText } from '../app-text';
import { Icon } from '../icon';
import { PressableScale } from '../pressable-scale';
import { createListRowStyles } from './list-row.styles';

interface Props {
  title: string;
  note?: string;
  value?: string;
  leading?: ReactNode;
  onPress?: () => void;
  label?: string;
  isLast?: boolean;
  minHeight?: number;
}

export const ListRow = ({ title, note, value, leading, onPress, label, isLast = false, minHeight = 54 }: Props) => {
  const { styles } = useStyles(createListRowStyles);
  const content = (
    <>
      {leading}
      <View style={styles.words}>
        <AppText variant="label">{title}</AppText>
        {note ? (
          <AppText variant="note" color="muted">
            {note}
          </AppText>
        ) : null}
      </View>
      {value ? (
        <AppText variant="note" color="muted">
          {value}
        </AppText>
      ) : null}
      {onPress ? <Icon name="chevron" size={18} color="muted" /> : null}
    </>
  );
  const rowStyle = [styles.row, { minHeight }, !isLast && styles.divided];

  return onPress ? (
    <PressableScale onPress={onPress} label={label ?? [title, note, value].filter(Boolean).join('. ')} style={rowStyle}>
      {content}
    </PressableScale>
  ) : (
    <View accessible style={rowStyle}>
      {content}
    </View>
  );
};
