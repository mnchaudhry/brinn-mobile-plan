import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { IconButton } from '@/components/icon-button';
import { PressableScale } from '@/components/pressable-scale';
import { TextField } from '@/components/text-field';
import { useAddBox } from './use-add-box';

interface Props {
  onAdd: (title: string) => void;
}

export const AddBox = ({ onAdd }: Props) => {
  const { styles, text, hasText, setText, add, talk } = useAddBox({ onAdd });

  return (
    <View style={styles.box}>
      <View style={styles.circle}>
        <Icon name="plusSmall" size={14} strokeWidth={2.2} color="muted" />
      </View>
      <TextField
        isBare
        label="Add something you need to do"
        placeholder="Add something you need to do"
        value={text}
        onChangeText={setText}
        onSubmitEditing={add}
        submitBehavior="submit"
        returnKeyType="done"
        style={styles.field}
      />
      {hasText ? (
        <PressableScale label="Add" onPress={add} hitSlop={4} style={styles.add}>
          <AppText variant="buttonBold" color="onAccent" style={styles.addText}>
            Add
          </AppText>
        </PressableScale>
      ) : (
        <IconButton icon="mic" iconSize={18} strokeWidth={1.9} size={36} isBordered={false} background="soft1" label="Say it instead" onPress={talk} />
      )}
    </View>
  );
};
