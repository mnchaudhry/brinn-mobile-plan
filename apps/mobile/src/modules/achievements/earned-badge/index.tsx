import { type Achievement } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { Badge } from '../badge';
import { EARNED_BADGE_STYLES } from './earned-badge.constants';

interface Props {
  achievement: Achievement;
  onPress: () => void;
}

export const EarnedBadge = ({ achievement, onPress }: Props) => (
  <PressableScale label={`${achievement.name}, earned`} onPress={onPress} style={EARNED_BADGE_STYLES.badge}>
    <Badge outfit={achievement.key} />
    <AppText variant="buttonSmall" style={EARNED_BADGE_STYLES.name}>
      {achievement.name}
    </AppText>
  </PressableScale>
);
