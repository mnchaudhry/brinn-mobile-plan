import { type ColorName } from '@brinn/tokens/colors.types';
import { type IconName } from '@/components/icon/icon.types';

export interface BrowseTileData {
  title: string;
  note: string;
  icon: IconName;
  color: ColorName;
  open: () => void;
}
