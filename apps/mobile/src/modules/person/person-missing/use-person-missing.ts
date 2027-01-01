import { useRouter } from 'expo-router';

export const usePersonMissing = () => {
  const router = useRouter();

  return { openPeople: () => router.navigate('/people') };
};
