import { useLocalSearchParams } from 'expo-router';
import { useTasks } from '@/hooks/use-tasks';

export const useTaskScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = useTasks().find((item) => item.id === id);

  return { isNew: id === 'new', task };
};
