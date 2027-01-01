import { type Person, type Plan } from '../../entities/entities.types';

export interface AgendaItem {
  id: string;
  time: string | null;
  title: string;
  note: string;
  isReminder: boolean;
  personId: string | null;
  planId: string | null;
}

export interface AgendaInput {
  date: string;
  plans: readonly Plan[];
  people: readonly Person[];
}

export interface PlanGroups {
  week: Plan[];
  laterThisMonth: Plan[];
  nextMonth: Plan[];
}
