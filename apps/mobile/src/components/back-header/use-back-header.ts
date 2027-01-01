import { useRouter } from 'expo-router';

export const useBackHeader = () => {
  const router = useRouter();

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return { goBack };
};
