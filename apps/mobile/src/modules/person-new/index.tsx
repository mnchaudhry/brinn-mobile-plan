import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { BackHeader } from '@/components/back-header';
import { Button } from '@/components/button';
import { ChipRow } from '@/components/chip-row';
import { IconCircle } from '@/components/icon-circle';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { GROUP_OPTIONS, PERSON_NEW_STYLES } from './person-new.constants';
import { usePersonNew } from './use-person-new';

export const PersonNewScreen = () => {
  const { draft, change, contactNote, saveTitle, canSave, openContacts, save } = usePersonNew();

  return (
    <Screen hasBottomInset contentContainerStyle={PERSON_NEW_STYLES.content} header={<BackHeader title="Who’s this?" />}>
      <AppText color="muted">A name is enough.</AppText>
      <AppText variant="buttonSmall" style={PERSON_NEW_STYLES.label}>
        Name
      </AppText>
      <TextField label="Name" placeholder="Their name" value={draft.name} onChangeText={(name) => change({ name })} autoCapitalize="words" />
      <AppText variant="buttonSmall" style={PERSON_NEW_STYLES.label}>
        Who are they to you?
      </AppText>
      <ChipRow label="Who are they to you?" options={GROUP_OPTIONS} value={draft.group} onChange={(group) => change({ group })} />
      {draft.group === 'other' ? (
        <TextField
          label="Who they are to you, in your words"
          placeholder="Neighbour, mentor, my doctor"
          value={draft.relation}
          onChangeText={(relation) => change({ relation })}
          autoFocus={!draft.relation}
          style={PERSON_NEW_STYLES.relation}
        />
      ) : null}
      <AppText variant="buttonSmall" style={PERSON_NEW_STYLES.label}>
        Anything I should know?
      </AppText>
      <TextField label="Anything I should know?" placeholder="How you met, their birthday" value={draft.about} onChangeText={(about) => change({ about })} />
      <View style={PERSON_NEW_STYLES.contacts}>
        <ListRow title="Pick from your contacts" note={contactNote} leading={<IconCircle icon="phone" />} onPress={openContacts} isLast />
      </View>
      <Button title={saveTitle} onPress={save} isDisabled={!canSave} style={PERSON_NEW_STYLES.save} />
    </Screen>
  );
};
