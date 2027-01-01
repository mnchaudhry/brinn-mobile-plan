import { type ReminderKind, type ReminderRepeat } from '@brinn/domain/entities/entities.types';
import { type DueChoice } from './task.types';

export const DUE_OPTIONS: readonly { value: DueChoice; title: string }[] = [
  { value: 'today', title: 'Today' },
  { value: 'tomorrow', title: 'Tomorrow' },
  { value: 'none', title: 'No date' },
];

export const KIND_OPTIONS: readonly { value: ReminderKind; title: string }[] = [
  { value: 'time', title: 'At a time' },
  { value: 'place', title: 'At a place' },
  { value: 'after', title: 'After…' },
];

export const REPEAT_OPTIONS: readonly { value: ReminderRepeat; title: string }[] = [
  { value: 'once', title: 'Once' },
  { value: 'weekly', title: 'Weekly' },
  { value: 'monthly', title: 'Monthly' },
];

export const LABEL_STARTS: Record<ReminderKind, string> = { time: '', place: 'When you get to ', after: 'After ' };

export const DEFAULT_TIME = '10:00';

export const TIME_STEP = 15;
