import { type Achievement, type Entry, type Goal, type Person, type Plan, type Task } from '../entities/entities.types';

const record = { createdAt: '2027-01-20T08:00:00.000Z', updatedAt: '2027-01-20T08:00:00.000Z', deletedAt: null };

export const buildTask = (changes: Partial<Task> = {}): Task => ({
  ...record,
  id: 'task',
  title: 'Water the plants',
  due: null,
  dueTime: null,
  steps: [],
  reminder: null,
  personIds: [],
  status: 'active',
  waitingNote: '',
  ...changes,
});

export const buildGoal = (changes: Partial<Goal> = {}): Goal => ({ ...record, id: 'goal', title: 'Read more', horizon: 'year', checkIns: [], unit: '', ...changes });

export const buildPlan = (changes: Partial<Plan> = {}): Plan => ({ ...record, id: 'plan', title: 'Coffee', date: '2027-01-26', time: null, note: '', personIds: [], confirmed: true, ...changes });

export const buildEntry = (changes: Partial<Entry> = {}): Entry => ({
  ...record,
  id: 'entry',
  date: '2027-01-24',
  title: '',
  body: 'A long lunch.',
  moods: [],
  personIds: [],
  attachments: [],
  locked: false,
  ...changes,
});

export const buildPerson = (changes: Partial<Person> = {}): Person => ({
  ...record,
  id: 'person',
  name: 'Mum',
  group: 'family',
  relation: '',
  about: '',
  birthday: null,
  giftIdeas: [],
  phone: null,
  highlight: '',
  lately: '',
  ...changes,
});

export const buildAchievement = (changes: Partial<Achievement> = {}): Achievement => ({
  ...record,
  id: 'achievement',
  key: 'on-a-roll',
  name: 'On a roll',
  how: '',
  reward: 'A scarf',
  slot: 'neck',
  earnedAt: null,
  progress: null,
  ...changes,
});
