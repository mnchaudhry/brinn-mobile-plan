import { View } from 'react-native';
import { Svg } from 'react-native-svg';
import { Mascot } from '@/components/mascot';
import { VectorPaths } from '@/components/vector/vector-paths';
import { BADGE_STYLES } from './badge.constants';
import { useBadge } from './use-badge';

interface Props {
  outfit: string;
  isLarge?: boolean;
}

export const Badge = ({ outfit, isLarge = false }: Props) => {
  const { backing } = useBadge({ outfit });
  const size = isLarge ? 128 : 72;

  return (
    <View style={[BADGE_STYLES.box, { width: size, height: size, paddingTop: isLarge ? 9 : 5 }]}>
      <Svg width={size} height={size} viewBox="0 0 64 64" style={BADGE_STYLES.backing}>
        <VectorPaths shapes={backing} />
      </Svg>
      <Mascot size={isLarge ? 82 : 46} wearing={outfit} />
    </View>
  );
};
