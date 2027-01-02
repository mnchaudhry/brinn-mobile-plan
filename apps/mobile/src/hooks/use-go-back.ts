import { useRouter } from 'expo-router';

export const useGoBack = () => {
  const router = useRouter();

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return { goBack };
};
