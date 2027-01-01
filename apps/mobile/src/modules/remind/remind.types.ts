import { type IconName } from '@/components/icon/icon.types';

export type ReminderSlot = 'morning' | 'evening';

export interface ReminderSlotData {
  title: string;
  note: string;
  sheetTitle: string;
  icon: IconName;
  presets: readonly number[];
  base: number;
  from: string;
  till: string;
}
