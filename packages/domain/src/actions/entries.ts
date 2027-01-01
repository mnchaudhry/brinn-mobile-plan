import { z } from 'zod';
import { type Entry } from '../entities/entities.types';
import { entrySchema } from '../entities/entry.schemas';
import { defineAction, fail, succeed } from './define-action';
import { changeRecord, createRecord } from './records';

const idSchema = z.object({ id: z.string() });
const contentSchema = entrySchema.pick({ title: true, moods: true, personIds: true, attachments: true }).partial();

const joinText = (first: string, second: string) => [first, second].filter((part) => part.length > 0).join('\n\n');

const mergeIds = (first: readonly string[], second: readonly string[]) => [...new Set([...first, ...second])];

export const writeEntry = defineAction(contentSchema.extend({ date: entrySchema.shape.date, body: z.string().trim() }), async (input, deps) => {
  const { date, body, title = '', moods = [], personIds = [], attachments = [] } = input;
  if (body.length === 0 && attachments.length === 0 && moods.length === 0) return fail('invalid', 'Nothing to save');

  const entries = await deps.repositories.entries.list();
  const current = entries.find((entry) => entry.date === date && entry.deletedAt === null);
  if (current) {
    return changeRecord(deps.repositories.entries, current.id, deps, (entry) => ({
      ...entry,
      title: entry.title || title,
      body: joinText(entry.body, body),
      moods: mergeIds(entry.moods, moods),
      personIds: mergeIds(entry.personIds, personIds),
      attachments: [...entry.attachments, ...attachments],
    }));
  }

  const entry: Entry = { ...createRecord(deps), date, title, body, moods, personIds, attachments, locked: false };
  await deps.repositories.entries.save(entry);
  return succeed(entry);
});

export const updateEntry = defineAction(contentSchema.extend({ id: z.string(), body: z.string().optional() }), ({ id, ...changes }, deps) =>
  changeRecord(deps.repositories.entries, id, deps, (entry) => ({ ...entry, ...changes })),
);

export const deleteEntry = defineAction(idSchema, ({ id }, deps) => changeRecord(deps.repositories.entries, id, deps, (entry) => ({ ...entry, deletedAt: deps.clock.now().toISOString() })));

export const restoreEntry = defineAction(idSchema, async ({ id }, deps) => {
  const entry = await deps.repositories.entries.get(id);
  if (!entry) return fail('not-found', `Nothing found with id ${id}`);
  const restored: Entry = { ...entry, deletedAt: null, updatedAt: deps.clock.now().toISOString() };
  await deps.repositories.entries.save(restored);
  return succeed(restored);
});

export const lockEntry = defineAction(idSchema, ({ id }, deps) => changeRecord(deps.repositories.entries, id, deps, (entry) => ({ ...entry, locked: true })));

export const unlockEntry = defineAction(idSchema, ({ id }, deps) => changeRecord(deps.repositories.entries, id, deps, (entry) => ({ ...entry, locked: false })));
