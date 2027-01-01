import { useRouter } from 'expo-router';
import { useGoals } from '@/hooks/use-goals';

export const useGoalsSection = () => {
  const router = useRouter();
  const goals = useGoals();

  return { goals, openGoals: () => router.push('/goal/new') };
};
