import { type Achievement } from '@brinn/domain/entities/entities.types';
import { useSettings } from '@/hooks/use-settings';
import { useStyles } from '@/theme/use-styles';
import { useProgressText } from '../use-progress-text';
import { createAchievementSheetStyles } from './achievement-sheet.styles';

export const useAchievementSheet = ({ achievement }: { achievement: Achievement }) => {
  const { styles } = useStyles(createAchievementSheetStyles);
  const { settings, mascotName } = useSettings();
  const { progress } = useProgressText({ achievement });

  return { styles, progress, wearTitle: settings.wearing === achievement.key ? 'Take it off' : `Put it on ${mascotName}` };
};
