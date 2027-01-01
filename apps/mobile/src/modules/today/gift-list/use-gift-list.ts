import { useRouter } from 'expo-router';

export const useGiftList = ({ id }: { id: string }) => {
  const router = useRouter();

  return { openPerson: () => router.push(`/person/${id}`) };
};
