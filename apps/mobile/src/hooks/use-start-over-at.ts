import { type Href, useRouter } from 'expo-router';

export const useStartOverAt = () => {
  const router = useRouter();

  const startOverAt = (href: Href) => {
    if (router.canDismiss()) router.dismissAll();
    router.replace(href);
  };

  return { startOverAt };
};
