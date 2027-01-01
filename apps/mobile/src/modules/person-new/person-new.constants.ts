import { StyleSheet } from 'react-native';
import { type PersonGroup } from '@brinn/domain/entities/entities.types';

export const GROUP_OPTIONS: readonly { value: PersonGroup; title: string }[] = [
  { value: 'friend', title: 'Friend' },
  { value: 'family', title: 'Family' },
  { value: 'work', title: 'Work' },
  { value: 'other', title: 'Other' },
];

export const CONTACT_NOTES = { idle: 'Only the ones you choose', opening: 'Opening your contacts', refused: 'I can’t see your contacts. A name still works' };

export const PERSON_NEW_STYLES = StyleSheet.create({
  content: { paddingTop: 8 },
  label: { marginTop: 14, marginBottom: 8 },
  relation: { marginTop: 8 },
  contacts: { marginTop: 16 },
  save: { marginTop: 24 },
});
