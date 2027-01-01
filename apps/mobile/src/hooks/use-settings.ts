import { MASCOT_SHAPE_NAMES } from '@brinn/domain/entities/settings.constants';
import { MASCOT_SHAPE_COLORS } from '@brinn/tokens/colors.constants';
import { useDataStore } from '@/stores/data-store';

export const useSettings = () => {
  const settings = useDataStore((state) => state.settings);
  const mascotName = settings.mascotName || MASCOT_SHAPE_NAMES[settings.mascot];
  const mascotColor = settings.mascotColor ?? MASCOT_SHAPE_COLORS[settings.mascot];

  return { settings, mascotName, mascotColor };
};
