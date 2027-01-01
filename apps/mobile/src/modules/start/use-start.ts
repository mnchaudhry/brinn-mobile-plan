import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStyles } from '@/theme/use-styles';
import { createStartStyles } from './start.styles';

export const useStart = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { styles } = useStyles(createStartStyles);

  const goOn = () => router.push('/meet');

  return { styles, insetStyle: { paddingTop: insets.top }, goOn };
};
