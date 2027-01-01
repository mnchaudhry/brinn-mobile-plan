import { View } from 'react-native';
import { type Achievement } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { IconButton } from '@/components/icon-button';
import { Badge } from '../badge';
import { useAchievementSheet } from './use-achievement-sheet';

interface Props {
  achievement: Achievement;
  onClose: () => void;
  onWear: () => void;
}

export const AchievementSheet = ({ achievement, onClose, onWear }: Props) => {
  const { styles, progress, wearTitle } = useAchievementSheet({ achievement });

  return (
    <BottomSheet isOpen label={achievement.name} onClose={onClose}>
      <View style={styles.close}>
        <IconButton icon="close" iconSize={20} label="Close" onPress={onClose} />
      </View>
      <View style={styles.badge}>
        <Badge outfit={achievement.key} isLarge />
      </View>
      <AppText variant="title" isHeading style={styles.title}>
        {achievement.name}
      </AppText>
      <AppText style={styles.how}>{achievement.how}</AppText>
      <View style={styles.facts}>
        <View>
          <AppText variant="note" color="muted">
            Reward
          </AppText>
          <AppText style={styles.value}>{achievement.reward}</AppText>
        </View>
        <View>
          <AppText variant="note" color="muted" style={styles.right}>
            {achievement.earnedAt ? 'Earned' : 'So far'}
          </AppText>
          <AppText style={[styles.value, styles.right]}>{progress}</AppText>
        </View>
      </View>
      {achievement.earnedAt ? <Button title={wearTitle} onPress={onWear} style={styles.wear} /> : null}
    </BottomSheet>
  );
};
