import { Stack } from 'expo-router';
import { useRootLayout } from './use-root-layout';

export const RootLayout = () => {
  const { isReady } = useRootLayout();

  if (!isReady) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
};
