import { View } from 'react-native';
import { type ColorName } from '@brinn/tokens/colors.types';
import { FONTS } from '@brinn/tokens/type.constants';
import { useTheme } from '@/theme/use-theme';
import { AppText } from '../app-text';
import { PERSON_BADGE_STYLES } from './person-badge.constants';

interface Props {
  name: string;
  size?: number;
  color?: ColorName;
}

export const PersonBadge = ({ name, size = 38, color = 'page' }: Props) => {
  const { colors } = useTheme();

  return (
    <View accessible={false} style={[PERSON_BADGE_STYLES.circle, { width: size, height: size, backgroundColor: colors[color] }]}>
      <AppText maxFontSizeMultiplier={1} style={{ fontFamily: FONTS.heading, fontSize: Math.round(size * 0.42), lineHeight: Math.round(size * 0.56) }}>
        {name.charAt(0).toUpperCase()}
      </AppText>
    </View>
  );
};
