import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';

export const MODE_PREVIEW_STYLES = StyleSheet.create({
  page: { position: 'absolute', top: 0, right: 0, bottom: 0, paddingVertical: 12, paddingHorizontal: 11 },
  kicker: { width: '34%', height: 5, borderRadius: RADIUS.bar },
  title: { width: '78%', height: 7, marginTop: 10, borderRadius: RADIUS.bar },
  line: { width: '56%', height: 7, marginTop: 4, borderRadius: RADIUS.bar },
  button: { height: 38, marginTop: 9, borderRadius: RADIUS.bar },
  field: { height: 24, marginTop: 6, borderRadius: RADIUS.bar, borderWidth: 1 },
});
