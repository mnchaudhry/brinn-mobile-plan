import { StyleSheet } from 'react-native';

export const RECENT_WORDS_STYLES = StyleSheet.create({
  box: { marginTop: 16 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  clear: { marginVertical: -6, paddingVertical: 6 },
  words: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
});
