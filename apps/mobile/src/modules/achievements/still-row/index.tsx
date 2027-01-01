import { View } from 'react-native';
import { type Achievement } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { OutfitPicture } from '../outfit-picture';
import { useStillRow } from './use-still-row';

interface Props {
  achievement: Achievement;
  onPress: () => void;
  isLast: boolean;
}

export const StillRow = ({ achievement, onPress, isLast }: Props) => {
  const { styles, progress, how } = useStillRow({ achievement });

  return (
    <PressableScale label={`${achievement.name}. ${progress}. ${how}`} onPress={onPress} style={[styles.row, !isLast && styles.divided]}>
      <View style={styles.box}>
        <OutfitPicture outfit={achievement.key} size={34} />
      </View>
      <View style={styles.words}>
        <View style={styles.head}>
          <AppText style={styles.name}>{achievement.name}</AppText>
          <AppText variant="small" color="muted">
            {progress}
          </AppText>
        </View>
        <AppText variant="note" color="muted">
          {how}
        </AppText>
      </View>
    </PressableScale>
  );
};
