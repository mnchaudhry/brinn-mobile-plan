import { type Goal, type Person, type Plan, type Task } from '@brinn/domain/entities/entities.types';
import { type AgendaItem } from '@brinn/domain/rules/plans/plans.types';
import { type IconName } from '@/components/icon/icon.types';

export interface FutureDayInput {
  date: string;
  today: string;
  plans: readonly Plan[];
  people: readonly Person[];
  goals: readonly Goal[];
  tasks: readonly Task[];
}

export interface FutureDayReminder {
  id: string;
  title: string;
  note: string;
  icon: IconName;
}

export interface FutureDayView {
  title: string;
  note: string;
  birthdays: readonly Person[];
  giftPerson: Person | null;
  goal: { title: string; note: string } | null;
  agenda: readonly AgendaItem[];
  reminders: readonly FutureDayReminder[];
}
