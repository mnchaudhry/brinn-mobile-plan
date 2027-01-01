import { StyleSheet } from 'react-native';
import { SWITCH_KNOB } from '@brinn/tokens/colors.constants';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';
import { THUMB_SIZE } from './color-slider.constants';

export const createColorSliderStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    box: { flex: 1, minWidth: 0 },
    touch: { height: 32, justifyContent: 'center' },
    track: { height: 12, overflow: 'hidden', borderRadius: RADIUS.bar },
    rim: { position: 'absolute', width: THUMB_SIZE, height: THUMB_SIZE, borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.lineStrong },
    thumb: { flex: 1, borderRadius: RADIUS.pill, borderWidth: 3, borderColor: SWITCH_KNOB },
  });
