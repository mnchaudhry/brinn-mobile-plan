import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { IconButton } from '@/components/icon-button';
import { PressableScale } from '@/components/pressable-scale';
import { TextField } from '@/components/text-field';
import { useSearchField } from './use-search-field';

interface Props {
  query: string;
  onChange: (query: string) => void;
  onSubmit: () => void;
}

export const SearchField = ({ query, onChange, onSubmit }: Props) => {
  const { styles, cancel } = useSearchField();

  return (
    <View style={styles.bar}>
      <View style={styles.box}>
        <Icon name="search" size={20} color="muted" />
        <TextField isBare autoFocus label="Search" placeholder="Search" value={query} onChangeText={onChange} onSubmitEditing={onSubmit} returnKeyType="search" autoCorrect={false} autoCapitalize="none" style={styles.field} />
        {query ? <IconButton icon="close" iconSize={14} strokeWidth={2.2} size={28} isBordered={false} background="soft1" label="Clear search" onPress={() => onChange('')} /> : null}
      </View>
      <PressableScale label="Cancel" onPress={cancel} hitSlop={4} style={styles.cancel}>
        <AppText variant="button">Cancel</AppText>
      </PressableScale>
    </View>
  );
};
