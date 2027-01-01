import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';
import { type PeopleFilter } from './people.types';

export const PEOPLE_FILTERS: readonly { value: PeopleFilter; title: string }[] = [
  { value: 'all', title: 'All' },
  { value: 'family', title: 'Family' },
  { value: 'work', title: 'Work' },
  { value: 'friend', title: 'Friends' },
];

export const PEOPLE_STYLES = StyleSheet.create({
  header: { paddingTop: 16, paddingHorizontal: PAGE_PADDING, paddingBottom: 6 },
  content: { paddingTop: 0 },
  filters: { marginTop: 12 },
  rows: { marginTop: 8 },
});
