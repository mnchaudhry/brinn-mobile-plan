import { useRouter } from 'expo-router';
import { type SearchResult } from '@brinn/domain/rules/search/search.types';

export const useResultRow = ({ result, onOpen }: { result: SearchResult; onOpen: () => void }) => {
  const router = useRouter();
  const { source, targetId } = result;

  const open = () => {
    onOpen();
    if (source === 'task') return router.push(`/task/${targetId}`);
    if (source === 'goal') return router.push('/plans');
    return router.push(source === 'plan' || source === 'day' ? `/day/${targetId}` : `/person/${targetId}`);
  };

  return { label: [result.title, result.note, result.label].filter(Boolean).join('. '), open };
};
