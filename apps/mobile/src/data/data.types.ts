import { type Achievement, type Entry, type Goal, type Person, type Plan, type Settings, type Task } from '@brinn/domain/entities/entities.types';

export type SeedKind = 'sample' | 'empty';

export interface Seed {
  tasks: readonly Task[];
  goals: readonly Goal[];
  plans: readonly Plan[];
  entries: readonly Entry[];
  people: readonly Person[];
  achievements: readonly Achievement[];
  settings: Settings;
}
