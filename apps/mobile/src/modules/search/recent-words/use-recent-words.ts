import { useSearchStore } from '@/stores/search-store';

export const useRecentWords = () => {
  const recent = useSearchStore((state) => state.recent);
  const forget = useSearchStore((state) => state.forget);

  return { recent, forget };
};
