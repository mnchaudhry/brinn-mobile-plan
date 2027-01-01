import { useRouter } from 'expo-router';
import { useAchievements } from '@/hooks/use-achievements';
import { useSettings } from '@/hooks/use-settings';
import { EMPTY_PROGRESS } from './screen-header.constants';

export const useScreenHeader = () => {
  const router = useRouter();
  const { settings } = useSettings();
  const progress = useAchievements().find(({ key }) => key === 'all-set')?.progress ?? EMPTY_PROGRESS;

  const openAchievements = () => router.push('/achievements');

  const openSearch = () => router.push('/search');

  const openSettings = () => router.push('/settings');

  return { settings, progress, openAchievements, openSearch, openSettings };
};
