import { DEFAULT_SETTINGS } from '@brinn/domain/entities/settings.constants';
import { type Repositories } from '@brinn/domain/repositories/repositories.types';
import { type Seed, type SeedKind } from './data.types';
import { ACHIEVEMENTS } from './fixtures/achievements.constants';
import { ENTRIES } from './fixtures/entries.constants';
import { GOALS } from './fixtures/goals.constants';
import { PEOPLE } from './fixtures/people.constants';
import { PLANS } from './fixtures/plans.constants';
import { SAMPLE_SETTINGS } from './fixtures/settings.constants';
import { TASKS } from './fixtures/tasks.constants';
import { createMemoryRepository } from './memory/create-memory-repository';
import { createSettingsRepository } from './settings/create-settings-repository';

const getSeed = (kind: SeedKind): Seed => {
  if (kind === 'sample') return { tasks: TASKS, goals: GOALS, plans: PLANS, entries: ENTRIES, people: PEOPLE, achievements: ACHIEVEMENTS, settings: SAMPLE_SETTINGS };
  const achievements = ACHIEVEMENTS.map((achievement) => ({ ...achievement, earnedAt: null, progress: achievement.progress && { ...achievement.progress, now: 0 } }));
  return { tasks: [], goals: [], plans: [], entries: [], people: [], achievements, settings: DEFAULT_SETTINGS };
};

export const createRepositories = (kind: SeedKind): Repositories => {
  const seed = getSeed(kind);
  return {
    tasks: createMemoryRepository(seed.tasks),
    goals: createMemoryRepository(seed.goals),
    plans: createMemoryRepository(seed.plans),
    entries: createMemoryRepository(seed.entries),
    people: createMemoryRepository(seed.people),
    achievements: createMemoryRepository(seed.achievements),
    settings: createSettingsRepository(seed.settings),
  };
};
