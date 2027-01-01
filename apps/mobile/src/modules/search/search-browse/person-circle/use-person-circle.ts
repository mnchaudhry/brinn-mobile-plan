import { useRouter } from 'expo-router';
import { usePersonColor } from '@/hooks/use-person-color';

export const usePersonCircle = ({ id }: { id: string }) => {
  const router = useRouter();
  const { getPersonColor } = usePersonColor();

  return { color: getPersonColor(id), open: () => router.push(`/person/${id}`) };
};
