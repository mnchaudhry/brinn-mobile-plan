import { type Goal } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { ProgressDots } from '@/components/progress-dots';
import { GOAL_DOTS } from '../goals-section.constants';
import { useGoalCard } from './use-goal-card';

interface Props {
  goal: Goal;
  onPress: () => void;
}

export const GoalCard = ({ goal, onPress }: Props) => {
  const { styles, count } = useGoalCard({ goal });

  return (
    <PressableScale label={`${goal.title}. ${count}`} onPress={onPress} style={styles.card}>
      <AppText variant="cardTitle" style={styles.title}>
        {goal.title}
      </AppText>
      <AppText variant="note" color="muted" style={styles.count}>
        {count}
      </AppText>
      <ProgressDots now={goal.checkIns.length} of={GOAL_DOTS} />
    </PressableScale>
  );
};
