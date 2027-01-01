import { useState } from 'react';
import { type Reminder, type ReminderKind } from '@brinn/domain/entities/entities.types';
import { addDaysToKey } from '@brinn/domain/rules/dates';
import { type DueChoice } from './task.types';
import { createReminder } from './task.utils';

interface TaskDraftInput {
  due: string | null;
  reminder: Reminder | null;
  today: string;
}

export const useTaskDraft = (initial: TaskDraftInput) => {
  const { today } = initial;
  const [due, setDue] = useState(initial.due);
  const [reminder, setReminder] = useState(initial.reminder);
  const tomorrow = addDaysToKey(today, 1);
  const dueDates: Record<DueChoice, string | null> = { today, tomorrow, none: null };
  const dated = due === tomorrow ? 'tomorrow' : null;
  const soon = due === today ? 'today' : dated;
  const dueChoice: DueChoice | null = due === null ? 'none' : soon;

  return {
    due,
    dueChoice,
    reminder,
    pickDue: (choice: DueChoice) => setDue(dueDates[choice]),
    pickKind: (kind: ReminderKind) => setReminder((current) => (current?.kind === kind ? current : createReminder(kind, current))),
    changeReminder: (changes: Partial<Reminder>) => setReminder((current) => (current ? { ...current, ...changes } : null)),
  };
};

export type TaskDraft = ReturnType<typeof useTaskDraft>;
