import { type Entry, type Person, type Plan } from '@brinn/domain/entities/entities.types';

export type StripDayKind = 'birthday' | 'planned' | 'maybe' | 'free';

export interface StripDayInput {
  date: string;
  today: string;
  entry: Entry | null;
  plans: readonly Plan[];
  people: readonly Person[];
}
