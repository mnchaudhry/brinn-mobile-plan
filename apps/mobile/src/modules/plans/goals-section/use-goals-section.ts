import { useRouter } from 'expo-router';
import { Keyboard } from 'react-native';
import { useGoals } from '@/hooks/use-goals';

export const useGoalsSection = () => {
  const router = useRouter();
  const goals = useGoals();

  const openGoals = () => {
    // NOTE: a screen that opens with the keyboard already up is never told its height
    Keyboard.dismiss();
    router.push('/goal/new');
  };

  return { goals, openGoals };
};
