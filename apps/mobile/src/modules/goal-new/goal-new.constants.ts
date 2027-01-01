import { StyleSheet } from 'react-native';
import { type Horizon } from '@brinn/domain/entities/entities.types';

export const HORIZON_OPTIONS: readonly { value: Horizon; title: string }[] = [
  { value: 'week', title: 'This week' },
  { value: 'month', title: 'This month' },
  { value: 'year', title: 'This year' },
];

export const GOAL_NEW_STYLES = StyleSheet.create({
  content: { paddingTop: 14 },
  label: { marginTop: 14, marginBottom: 8 },
});
