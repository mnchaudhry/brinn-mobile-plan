import { View } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { AppText } from '../app-text';
import { Icon } from '../icon';
import { IconButton } from '../icon-button';
import { createFileChipStyles } from './file-chip.styles';

interface Props {
  name: string;
  note: string;
  onRemove?: () => void;
}

export const FileChip = ({ name, note, onRemove }: Props) => {
  const { styles } = useStyles(createFileChipStyles);

  return (
    <View style={styles.chip}>
      <Icon name="clip" size={16} />
      <View style={styles.words}>
        <AppText variant="buttonSmall" numberOfLines={1} style={styles.name}>
          {name}
        </AppText>
        <AppText variant="small" color="muted">
          {note}
        </AppText>
      </View>
      {onRemove ? (
        <View style={styles.remove}>
          <IconButton icon="close" label="Remove file" onPress={onRemove} size={18} iconSize={12} color="onInk" background="ink" isBordered={false} />
        </View>
      ) : null}
    </View>
  );
};
