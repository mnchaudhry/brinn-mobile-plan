import { type Achievement, type Entry, type Goal, type Person, type Plan, type Settings, type Task } from '../entities/entities.types';

export interface Repository<Item> {
  list: () => Promise<readonly Item[]>;
  get: (id: string) => Promise<Item | null>;
  save: (item: Item) => Promise<void>;
  remove: (id: string) => Promise<void>;
  subscribe: (listener: () => void) => () => void;
  clear: () => Promise<void>;
}

export type TaskRepository = Repository<Task>;
export type GoalRepository = Repository<Goal>;
export type PlanRepository = Repository<Plan>;
export type EntryRepository = Repository<Entry>;
export type PersonRepository = Repository<Person>;
export type SettingsRepository = Repository<Settings>;
export type AchievementRepository = Repository<Achievement>;

export interface Repositories {
  tasks: TaskRepository;
  goals: GoalRepository;
  plans: PlanRepository;
  entries: EntryRepository;
  people: PersonRepository;
  settings: SettingsRepository;
  achievements: AchievementRepository;
}
