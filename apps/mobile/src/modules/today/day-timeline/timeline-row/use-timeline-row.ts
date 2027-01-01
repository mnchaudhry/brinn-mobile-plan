import { useRouter } from 'expo-router';
import { type AgendaItem } from '@brinn/domain/rules/plans/plans.types';
import { formatTime } from '@brinn/domain/rules/times/index';
import { useStyles } from '@/theme/use-styles';
import { createTimelineRowStyles } from './timeline-row.styles';

export const useTimelineRow = ({ item }: { item: AgendaItem }) => {
  const router = useRouter();
  const { styles } = useStyles(createTimelineRowStyles);

  const open = () => {
    if (item.personId) router.push(`/person/${item.personId}`);
  };

  return { styles, time: item.time ? formatTime(item.time) : '', canOpen: item.personId !== null, open };
};
