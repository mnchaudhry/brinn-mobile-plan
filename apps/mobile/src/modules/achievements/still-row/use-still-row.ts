import { type Achievement } from '@brinn/domain/entities/entities.types';
import { useStyles } from '@/theme/use-styles';
import { useProgressText } from '../use-progress-text';
import { createStillRowStyles } from './still-row.styles';

export const useStillRow = ({ achievement }: { achievement: Achievement }) => {
  const { styles } = useStyles(createStillRowStyles);
  const { progress } = useProgressText({ achievement });

  return { styles, progress, how: achievement.how.split(/(?<=\.)\s/)[0] ?? '' };
};
