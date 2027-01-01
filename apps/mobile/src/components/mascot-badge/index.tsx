import { View } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { Mascot } from '../mascot';
import { createMascotBadgeStyles } from './mascot-badge.styles';

export const MascotBadge = () => {
  const { styles } = useStyles(createMascotBadgeStyles);

  return (
    <View style={styles.circle}>
      <View style={styles.mascot}>
        <Mascot size={54} />
      </View>
    </View>
  );
};
