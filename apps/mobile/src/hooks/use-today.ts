import { toDateKey } from '@brinn/domain/rules/dates';
import { useActionDeps } from './use-action-deps';

export const useToday = () => {
  const now = useActionDeps().clock.now();

  return { today: toDateKey(now), minutesNow: now.getHours() * 60 + now.getMinutes() };
};
