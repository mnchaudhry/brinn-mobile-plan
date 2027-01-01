import { View } from 'react-native';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { TextField } from '@/components/text-field';
import { useAddPerson } from './use-add-person';

interface Props {
  onAdd: (name: string) => void;
}

export const AddPerson = ({ onAdd }: Props) => {
  const { styles, colors, name, setName, hasName, add } = useAddPerson({ onAdd });

  return (
    <View style={styles.row}>
      <PressableScale label={hasName ? `Add ${name.trim()}` : 'Add someone with the form'} onPress={add} style={styles.circle}>
        <Icon name="plusSmall" size={18} strokeWidth={1.8} />
      </PressableScale>
      <TextField
        isBare
        label="Add someone by name"
        placeholder="Add someone"
        placeholderTextColor={colors.ink}
        value={name}
        onChangeText={setName}
        onSubmitEditing={add}
        submitBehavior="submit"
        returnKeyType="done"
        autoCapitalize="words"
        style={styles.field}
      />
      {hasName ? <Button title="Add" isSmall onPress={add} style={styles.add} /> : null}
    </View>
  );
};
