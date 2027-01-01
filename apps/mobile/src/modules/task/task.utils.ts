import { type Reminder, type ReminderKind } from '@brinn/domain/entities/entities.types';
import { DEFAULT_TIME, LABEL_STARTS } from './task.constants';

export const createReminder = (kind: ReminderKind, previous: Reminder | null): Reminder => ({
  kind,
  at: kind === 'time' ? (previous?.at ?? DEFAULT_TIME) : null,
  repeat: previous?.repeat ?? 'once',
  label: LABEL_STARTS[kind],
});

export const isReminderReady = (reminder: Reminder | null) => reminder === null || reminder.kind === 'time' || reminder.label.trim().length > LABEL_STARTS[reminder.kind].trim().length;

export const tidyReminder = (reminder: Reminder | null) => (reminder ? { ...reminder, label: reminder.label.trim() } : null);
