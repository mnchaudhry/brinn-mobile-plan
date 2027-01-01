import { StyleSheet } from 'react-native';
import { type TouchKind } from '@brinn/domain/rules/people/people.types';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';

export const TOUCH_ACTIONS: Record<TouchKind, string> = { meeting: 'Message', birthday: 'Gift ideas', recent: 'Say thanks', quiet: 'Say hi', new: 'Say hi' };

export const PEOPLE_ROW_STYLES = StyleSheet.create({
  scroll: { flexGrow: 0, marginTop: 12, marginHorizontal: -PAGE_PADDING },
  row: { gap: 8, paddingHorizontal: PAGE_PADDING },
});
