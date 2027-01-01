import { BADGE_BACKINGS } from '@/components/illustrations/outfits/outfits.constants';
import { useAchievements } from '@/hooks/use-achievements';

export const useBadge = ({ outfit }: { outfit: string }) => {
  const index = useAchievements().findIndex(({ key }) => key === outfit);

  return { backing: BADGE_BACKINGS[Math.max(0, index) % BADGE_BACKINGS.length] ?? [] };
};
