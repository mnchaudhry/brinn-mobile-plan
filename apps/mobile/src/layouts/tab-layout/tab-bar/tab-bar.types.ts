import { type IconName } from '@/components/icon/icon.types';

export interface TabItemData {
  name: string;
  title: string;
  icon: IconName;
  activeIcon: IconName;
  details: readonly string[];
}
