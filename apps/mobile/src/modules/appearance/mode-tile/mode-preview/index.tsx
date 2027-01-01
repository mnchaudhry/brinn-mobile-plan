import { View } from 'react-native';
import { DARK_COLORS, LIGHT_COLORS } from '@brinn/tokens/colors.constants';
import { useTheme } from '@/theme/use-theme';
import { MODE_PREVIEW_STYLES } from './mode-preview.constants';

interface Props {
  isDark: boolean;
  width: number;
}

export const ModePreview = ({ isDark, width }: Props) => {
  const { colors } = useTheme();
  const { page, ink, surface, soft1, line, lineStrong } = isDark ? DARK_COLORS : LIGHT_COLORS;

  return (
    <View style={[MODE_PREVIEW_STYLES.page, { width, backgroundColor: page }]}>
      <View style={[MODE_PREVIEW_STYLES.kicker, { backgroundColor: ink }]} />
      <View style={[MODE_PREVIEW_STYLES.title, { backgroundColor: ink }]} />
      <View style={[MODE_PREVIEW_STYLES.line, { backgroundColor: ink }]} />
      <View style={[MODE_PREVIEW_STYLES.button, { backgroundColor: colors.accent }]} />
      <View style={[MODE_PREVIEW_STYLES.field, { backgroundColor: isDark ? soft1 : surface, borderColor: isDark ? lineStrong : line }]} />
    </View>
  );
};
