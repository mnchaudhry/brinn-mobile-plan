import { useRouter } from 'expo-router';

export const useTaskMissing = () => {
  const router = useRouter();

  return { openPlans: () => router.navigate('/plans') };
};
