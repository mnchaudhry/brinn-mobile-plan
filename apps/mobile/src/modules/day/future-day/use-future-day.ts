import { formatLongDay } from '@brinn/domain/rules/dates';
import { getDayAgenda } from '@brinn/domain/rules/plans/index';
import { formatTime } from '@brinn/domain/rules/times/index';
import { usePeople } from '@/hooks/use-people';
import { usePlans } from '@/hooks/use-plans';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useStyles } from '@/theme/use-styles';
import { createEmptyDayStyles } from '../day.styles';

export const useFutureDay = ({ date }: { date: string }) => {
  const { styles } = useStyles(createEmptyDayStyles);
  const plans = getDayAgenda({ date, plans: usePlans(), people: usePeople() });
  const openSheet = useAddSheetStore((state) => state.openSheet);

  return { styles, day: formatLongDay(date), plans: plans.map((plan) => ({ ...plan, time: plan.time ? formatTime(plan.time) : 'Any' })), addPlan: () => openSheet({ date }) };
};
