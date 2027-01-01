import { type Achievement, type Entry, type Goal, type Person, type Plan, type Settings, type Task } from '@brinn/domain/entities/entities.types';

export interface DataSnapshot {
  tasks: readonly Task[];
  goals: readonly Goal[];
  plans: readonly Plan[];
  entries: readonly Entry[];
  people: readonly Person[];
  achievements: readonly Achievement[];
  settings: Settings;
}

export interface DataState extends DataSnapshot {
  isLoaded: boolean;
  setSnapshot: (snapshot: Partial<DataSnapshot>) => void;
  markLoaded: () => void;
}
