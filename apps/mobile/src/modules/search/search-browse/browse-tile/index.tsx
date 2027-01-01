import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { useTheme } from '@/theme/use-theme';
import { type BrowseTileData } from '../search-browse.types';
import { BROWSE_TILE_STYLES } from './browse-tile.constants';

interface Props {
  tile: BrowseTileData;
}

export const BrowseTile = ({ tile }: Props) => {
  const { colors } = useTheme();

  return (
    <PressableScale label={`${tile.title}, ${tile.note}`} onPress={tile.open} style={[BROWSE_TILE_STYLES.tile, { backgroundColor: colors[tile.color] }]}>
      <Icon name={tile.icon} size={20} strokeWidth={1.8} />
      <View style={BROWSE_TILE_STYLES.words}>
        <AppText style={BROWSE_TILE_STYLES.title}>{tile.title}</AppText>
        <AppText variant="small" color="muted">
          {tile.note}
        </AppText>
      </View>
    </PressableScale>
  );
};
