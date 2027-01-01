import { type Achievement, type Entry, type Goal, type Person, type Task } from '../../entities/entities.types';

export interface AchievementFacts {
  today: string;
  entries: readonly Entry[];
  goals: readonly Goal[];
  people: readonly Person[];
  tasks: readonly Task[];
}

export interface AchievementInput extends AchievementFacts {
  achievements: readonly Achievement[];
}
