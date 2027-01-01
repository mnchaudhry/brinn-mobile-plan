import { type ReminderSlot, type ReminderSlotData } from './remind.types';

export const DAY_MINUTES = 1440;

export const REMINDER_SLOTS: Record<ReminderSlot, ReminderSlotData> = {
  morning: { title: 'Morning', note: 'A reminder to look at your day', sheetTitle: 'Morning check-in', icon: 'sun', presets: [420, 480, 540], base: 240, from: '4 am', till: '4 pm' },
  evening: { title: 'Evening', note: 'A reminder to write', sheetTitle: 'Evening check-in', icon: 'moon', presets: [1200, 1260, 1320], base: 960, from: '4 pm', till: '4 am' },
};
