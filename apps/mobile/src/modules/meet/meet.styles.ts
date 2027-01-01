import { StyleSheet } from 'react-native';
import { PAGE_PADDING, RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createMeetStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.wash0 },
    content: { flexGrow: 1 },
    top: { minHeight: 60, paddingTop: 16, paddingHorizontal: PAGE_PADDING, justifyContent: 'center' },
    stage: { height: 228, marginTop: 19, alignItems: 'center', justifyContent: 'flex-end' },
    smallStage: { height: 124 },
    panel: { flexGrow: 1, paddingTop: 20, paddingHorizontal: PAGE_PADDING, borderTopLeftRadius: RADIUS.sheet, borderTopRightRadius: RADIUS.sheet, backgroundColor: colors.page },
    label: { marginTop: 14, fontFamily: FONTS.bodySemi },
    nameRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', columnGap: 12, marginTop: 14 },
    nameLabel: { fontFamily: FONTS.bodySemi },
    name: { height: SIZE.touch, marginTop: 8 },
    save: { marginTop: 'auto' },
    saveGap: { height: 24 },
  });
