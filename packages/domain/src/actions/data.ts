import { z } from 'zod';
import { type Entry } from '../entities/entities.types';
import { defineAction, succeed } from './define-action';

const hideWords = (entry: Entry): Entry => ({ ...entry, title: '', body: '', moods: [], personIds: [], attachments: [] });

export const exportData = defineAction(z.object({ includeLocked: z.boolean() }), async ({ includeLocked }, { repositories, clock }) => {
  const [tasks, goals, plans, entries, people, settings, achievements] = await Promise.all([
    repositories.tasks.list(),
    repositories.goals.list(),
    repositories.plans.list(),
    repositories.entries.list(),
    repositories.people.list(),
    repositories.settings.list(),
    repositories.achievements.list(),
  ]);
  const visibleEntries = entries.map((entry) => (entry.locked && !includeLocked ? hideWords(entry) : entry));
  return succeed({ exportedAt: clock.now().toISOString(), tasks, goals, plans, entries: visibleEntries, people, settings, achievements });
});

export const deleteEverything = defineAction(z.object({}), async (_, { repositories }) => {
  await Promise.all(Object.values(repositories).map((repository) => repository.clear()));
  return succeed(null);
});
