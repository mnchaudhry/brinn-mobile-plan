import { useRouter } from 'expo-router';
import { useStyles } from '@/theme/use-styles';
import { createHighlightCardStyles } from './highlight-card.styles';

export const useHighlightCard = ({ id }: { id: string }) => {
  const router = useRouter();
  const { styles } = useStyles(createHighlightCardStyles);

  return { styles, open: () => router.push(`/person/${id}`) };
};
