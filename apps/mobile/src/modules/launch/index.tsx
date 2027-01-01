import { Redirect } from 'expo-router';
import { useSettings } from '@/hooks/use-settings';

export const LaunchScreen = () => {
  const { settings } = useSettings();

  return <Redirect href={settings.onboardedAt ? '/today' : '/start'} />;
};
