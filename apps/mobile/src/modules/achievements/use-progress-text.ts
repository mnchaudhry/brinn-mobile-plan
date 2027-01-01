import { type Achievement } from '@brinn/domain/entities/entities.types';
import { usePeople } from '@/hooks/use-people';
import { useToday } from '@/hooks/use-today';
import { formatProgress } from './achievements.utils';

export const useProgressText = ({ achievement }: { achievement: Achievement }) => {
  const people = usePeople();
  const { today } = useToday();

  return { progress: formatProgress(achievement, people, today) };
};
