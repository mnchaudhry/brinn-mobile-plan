import { useRouter } from 'expo-router';
import { useStyles } from '@/theme/use-styles';
import { createSearchFieldStyles } from './search-field.styles';

export const useSearchField = () => {
  const router = useRouter();
  const { styles } = useStyles(createSearchFieldStyles);

  const cancel = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/today');
  };

  return { styles, cancel };
};
