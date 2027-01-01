import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';

export const ADD_TILE_STYLES = StyleSheet.create({
  tile: { flex: 1, minHeight: 78, justifyContent: 'space-between', paddingVertical: 12, paddingHorizontal: 14, borderRadius: RADIUS.field },
});
