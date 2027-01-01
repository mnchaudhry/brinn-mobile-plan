import { StyleSheet } from 'react-native';

export const MONTH_CALENDAR_STYLES = StyleSheet.create({
  box: { marginTop: 4 },
  weeks: { marginTop: 12, gap: 4 },
  week: { flexDirection: 'row', justifyContent: 'space-between' },
  cell: { width: 44, gap: 4 },
  weekday: { textAlign: 'center' },
});
