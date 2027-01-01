import { StyleSheet } from 'react-native';
import { type MascotShape } from '@brinn/domain/entities/entities.types';

export const SHAPE_LABELS: Record<MascotShape, string> = { rocky: 'Rounded', tide: 'Two bumps', ember: 'Flame', bloom: 'Petals' };

export const FIRST_SLIDERS = { hue: 215, strength: 62, darkness: 45 };

export const NAME_TIP = 'My suggestion. Change it if you like';

export const MEET_ROW_STYLES = StyleSheet.create({
  shapes: { flexDirection: 'row', gap: 10, marginTop: 14 },
  colors: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2, marginHorizontal: -4 },
});
