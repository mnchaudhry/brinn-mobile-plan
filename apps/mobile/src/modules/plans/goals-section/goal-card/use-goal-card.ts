import { type Goal } from '@brinn/domain/entities/entities.types';
import { countOf } from '@brinn/domain/rules/times/index';
import { useStyles } from '@/theme/use-styles';
import { createGoalCardStyles } from './goal-card.styles';

export const useGoalCard = ({ goal }: { goal: Goal }) => {
  const { styles } = useStyles(createGoalCardStyles);
  const { length } = goal.checkIns;

  return { styles, count: length > 0 ? countOf(length, goal.unit || 'time') : 'Not started yet' };
};
