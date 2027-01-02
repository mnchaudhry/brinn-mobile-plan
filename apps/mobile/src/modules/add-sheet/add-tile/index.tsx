import { type ColorName } from '@brinn/tokens/colors.types';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { type IconName } from '@/components/icon/icon.types';
import { PressableScale } from '@/components/pressable-scale';
import { useTheme } from '@/theme/use-theme';
import { ADD_TILE_STYLES } from './add-tile.constants';

interface Props {
  title: string;
  icon: IconName;
  background: ColorName;
  color?: ColorName;
  onPress: () => void;
}

export const AddTile = ({ title, icon, background, color = 'ink', onPress }: Props) => {
  const { colors } = useTheme();

  return (
    <PressableScale label={title} onPress={onPress} style={[ADD_TILE_STYLES.tile, { backgroundColor: colors[background] }]}>
      <Icon name={icon} size={22} strokeWidth={1.8} color={color} />
      <AppText variant="buttonBold" color={color} numberOfLines={1} allowFontScaling={false}>
        {title}
      </AppText>
    </PressableScale>
  );
};
