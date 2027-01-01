import { type Entry, type Person, type Plan } from '../../entities/entities.types';

export interface PersonContext {
  person: Person;
  entries: readonly Entry[];
  plans: readonly Plan[];
  today: string;
}
