import { beforeEach, describe, expect, it } from 'vitest';
import { type Reminder } from '../entities/entities.types';
import { SETTINGS_ID } from '../entities/settings.constants';
import { buildEntry, buildPerson, buildTask } from '../testing/records';
import { createTestRepositories } from '../testing/repositories';
import { type ActionDeps, type Result } from './actions.types';
import { deleteEverything, exportData } from './data';
import { deleteEntry, lockEntry, restoreEntry, unlockEntry, updateEntry, writeEntry } from './entries';
import { createGoal } from './goals';
import { addPerson, updatePerson } from './people';
import { createPlan } from './plans';
import { completeOnboarding, updateSettings } from './settings';
import { clearReminder, completeTask, createTask, dropTask, reopenTask, setReminder, toggleStep, updateTask } from './tasks';

let deps: ActionDeps;
let count = 0;

const unwrap = <Value>(result: Result<Value>) => {
  if (!result.ok) throw new Error(result.error.message);
  return result.value;
};

beforeEach(() => {
  count = 0;
  deps = {
    repositories: createTestRepositories(),
    clock: { now: () => new Date('2027-01-26T08:00:00.000Z') },
    ids: {
      create: () => {
        count += 1;
        return `id-${count}`;
      },
    },
  };
});

describe('task actions', () => {
  it('creates a task with trimmed title and defaults', async () => {
    const task = unwrap(await createTask({ title: '  Call Hina ' }, deps));

    expect(task).toMatchObject({ id: 'id-1', title: 'Call Hina', status: 'active', due: null, steps: [], createdAt: '2027-01-26T08:00:00.000Z' });
    expect(await deps.repositories.tasks.get('id-1')).toEqual(task);
  });

  it('refuses an empty title and saves nothing', async () => {
    expect(await createTask({ title: '   ' }, deps)).toEqual({ ok: false, error: { code: 'invalid', message: 'A task needs a title' } });
    expect(await deps.repositories.tasks.list()).toHaveLength(0);
  });

  it('reports an unknown task', async () => {
    expect(await completeTask({ id: 'nope' }, deps)).toMatchObject({ ok: false, error: { code: 'not-found' } });
  });

  it('completes, reopens and drops', async () => {
    await deps.repositories.tasks.save(buildTask());

    expect(unwrap(await completeTask({ id: 'task' }, deps)).status).toBe('done');
    expect(unwrap(await reopenTask({ id: 'task' }, deps)).status).toBe('active');
    expect(unwrap(await dropTask({ id: 'task' }, deps)).status).toBe('dropped');
  });

  it('updates fields and keeps the rest', async () => {
    await deps.repositories.tasks.save(buildTask({ due: '2027-01-26' }));

    expect(unwrap(await updateTask({ id: 'task', due: null }, deps))).toMatchObject({ title: 'Water the plants', due: null });
  });

  it('toggles one step', async () => {
    const step = { note: '', done: false };
    await deps.repositories.tasks.save(buildTask({ steps: [{ id: 'a', title: 'A', ...step }, { id: 'b', title: 'B', ...step }] }));

    expect(unwrap(await toggleStep({ taskId: 'task', stepId: 'b' }, deps)).steps.map(({ done }) => done)).toEqual([false, true]);
  });

  it('sets and clears a reminder', async () => {
    await deps.repositories.tasks.save(buildTask());
    const reminder: Reminder = { kind: 'time', at: '10:00', repeat: 'once', label: 'At 10:00' };

    expect(unwrap(await setReminder({ taskId: 'task', reminder }, deps)).reminder).toEqual(reminder);
    expect(unwrap(await clearReminder({ taskId: 'task' }, deps)).reminder).toBeNull();
  });
});

describe('goal, plan and person actions', () => {
  it('creates a goal and refuses an empty one', async () => {
    expect(unwrap(await createGoal({ title: 'Run', horizon: 'month' }, deps))).toMatchObject({ title: 'Run', horizon: 'month', checkIns: [] });
    expect((await createGoal({ title: '', horizon: 'month' }, deps)).ok).toBe(false);
  });

  it('creates a plan and refuses a bad date', async () => {
    expect(unwrap(await createPlan({ title: 'Dinner', date: '2027-01-30' }, deps))).toMatchObject({ time: null, confirmed: true });
    expect((await createPlan({ title: 'Dinner', date: 'Saturday' }, deps)).ok).toBe(false);
  });

  it('adds and updates a person', async () => {
    const person = unwrap(await addPerson({ name: ' Sara ' }, deps));

    expect(person).toMatchObject({ name: 'Sara', group: 'other' });
    expect(unwrap(await updatePerson({ id: person.id, group: 'friend' }, deps))).toMatchObject({ name: 'Sara', group: 'friend' });
  });
});

describe('entry actions', () => {
  it('writes a new day', async () => {
    expect(unwrap(await writeEntry({ date: '2027-01-26', body: 'Coffee went well.' }, deps))).toMatchObject({ date: '2027-01-26', body: 'Coffee went well.', locked: false });
  });

  it('adds to the same day without changing earlier words', async () => {
    await deps.repositories.entries.save(buildEntry({ title: 'Lunch', moods: ['Happy'] }));
    const entry = unwrap(await writeEntry({ date: '2027-01-24', body: 'And a walk.', moods: ['Happy', 'Full'] }, deps));

    expect(entry).toMatchObject({ id: 'entry', title: 'Lunch', body: 'A long lunch.\n\nAnd a walk.', moods: ['Happy', 'Full'] });
    expect(await deps.repositories.entries.list()).toHaveLength(1);
  });

  it('starts a fresh page after the old one was deleted', async () => {
    await deps.repositories.entries.save(buildEntry());
    await deleteEntry({ id: 'entry' }, deps);
    await writeEntry({ date: '2027-01-24', body: 'Again' }, deps);

    expect(await deps.repositories.entries.list()).toHaveLength(2);
  });

  it('refuses an empty page', async () => {
    expect((await writeEntry({ date: '2027-01-26', body: ' ' }, deps)).ok).toBe(false);
  });

  it('edits, locks, unlocks, deletes and restores', async () => {
    await deps.repositories.entries.save(buildEntry());

    expect(unwrap(await updateEntry({ id: 'entry', title: 'New' }, deps))).toMatchObject({ title: 'New', body: 'A long lunch.' });
    expect(unwrap(await lockEntry({ id: 'entry' }, deps)).locked).toBe(true);
    expect(unwrap(await unlockEntry({ id: 'entry' }, deps)).locked).toBe(false);
    expect(unwrap(await deleteEntry({ id: 'entry' }, deps)).deletedAt).not.toBeNull();
    expect(unwrap(await restoreEntry({ id: 'entry' }, deps)).deletedAt).toBeNull();
  });
});

describe('settings and data actions', () => {
  it('saves settings over the defaults', async () => {
    expect(unwrap(await updateSettings({ mascotName: 'Fig', themeMode: 'dark' }, deps))).toMatchObject({ id: SETTINGS_ID, mascotName: 'Fig', themeMode: 'dark', mascot: 'rocky' });
  });

  it('completes onboarding', async () => {
    expect(unwrap(await completeOnboarding({ morningAt: 405, eveningAt: null }, deps))).toMatchObject({ morningAt: 405, eveningAt: null, onboardedAt: '2027-01-26T08:00:00.000Z' });
  });

  it('hides the words of locked pages in an export unless asked', async () => {
    await deps.repositories.entries.save(buildEntry({ title: 'Secret', body: 'Private words', locked: true }));
    const hidden = unwrap(await exportData({ includeLocked: false }, deps));
    const full = unwrap(await exportData({ includeLocked: true }, deps));

    expect(JSON.stringify(hidden)).not.toMatch(/Secret|Private words/);
    expect(JSON.stringify(full)).toMatch(/Private words/);
  });

  it('deletes everything', async () => {
    await deps.repositories.entries.save(buildEntry());
    await deps.repositories.people.save(buildPerson());
    await updateSettings({ mascotName: 'Fig' }, deps);
    await deleteEverything({}, deps);
    const left = await Promise.all(Object.values(deps.repositories).map((repository) => repository.list()));

    expect(left.flat()).toHaveLength(0);
  });
});
