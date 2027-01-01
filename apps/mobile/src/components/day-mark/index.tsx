import { View } from 'react-native';
import { type DayMarkName } from '@brinn/domain/rules/entries/entries.types';
import { PHOTO_TILE } from '@brinn/tokens/colors.constants';
import { useTheme } from '@/theme/use-theme';
import { Vector } from '../vector';
import { DAY_MARK_INKS, DAY_MARK_SHAPES } from './day-mark.constants';
import { DAY_MARK_STYLES } from './day-mark-styles.constants';

interface Props {
  mark: DayMarkName;
  isOnPhoto?: boolean;
}

export const DayMark = ({ mark, isOnPhoto = false }: Props) => {
  const { colors } = useTheme();

  return (
    <View pointerEvents="none" style={DAY_MARK_STYLES.box}>
      <Vector shapes={DAY_MARK_SHAPES[mark]} viewBox="0 0 46 16" preserveAspectRatio="xMidYMax slice" color={isOnPhoto ? PHOTO_TILE.ink : colors[DAY_MARK_INKS[mark]]} />
    </View>
  );
};
