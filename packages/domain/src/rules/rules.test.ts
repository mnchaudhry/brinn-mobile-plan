import { describe, expect, it } from 'vitest';
import { type Attachment } from '../entities/entities.types';
import { buildAchievement, buildEntry, buildGoal, buildPerson, buildPlan, buildTask } from '../testing/records';
import { evaluateAchievements } from './achievements';
import { formatLongDay, formatRelativeDay } from './dates';
import { getMonthGrid, getStripDays } from './days';
import { getDayMark, getEntryTitle, getFirstDay, getNeighbourDays, getStreak } from './entries';
import { formatBirthday, getDaysUntilBirthday, getEntriesWith, getNextBirthdayPerson, getWeeksQuiet, sortByTouch } from './people';
import { formatAddedMonth, formatDue, formatReminder, getActiveTasks, getDayAgenda, getDueNote, getNextPlan, getTasksForToday, groupPlans } from './plans';
import { searchEverything } from './search';
import { countOf, formatDuration, formatMinutesWithPeriod, formatTime, minutesToTime, timeToMinutes } from './times';

const TODAY = '2027-01-26';
const photo: Attachment = { id: 'p', kind: 'photo', uri: 'x', name: 'x', meta: null };

describe('times', () => {
  it('formats 12-hour times', () => {
    expect(formatTime('17:30')).toBe('5:30');
    expect(formatTime('00:05')).toBe('12:05');
    expect(formatMinutesWithPeriod(405)).toBe('6:45 am');
    expect(formatMinutesWithPeriod(720)).toBe('12:00 pm');
    expect(formatMinutesWithPeriod(1440 + 60)).toBe('1:00 am');
    expect(formatMinutesWithPeriod(0)).toBe('12:00 am');
    expect(minutesToTime(timeToMinutes('09:07'))).toBe('09:07');
    expect(formatDuration(42)).toBe('0:42');
    expect(formatDuration(125)).toBe('2:05');
  });

  it('counts in words', () => {
    expect(countOf(4, 'run')).toBe('Four runs');
    expect(countOf(1, 'night')).toBe('One night');
    expect(countOf(30, 'time')).toBe('30 times');
  });
});

describe('days', () => {
  it('names days', () => {
    expect(formatLongDay(TODAY)).toBe('Tuesday 26 January');
    expect(formatRelativeDay('2027-01-27', TODAY)).toBe('Tomorrow');
    expect(formatRelativeDay('2027-01-22', TODAY)).toBe('Friday');
    expect(formatRelativeDay('2026-12-22', TODAY)).toBe('22 December');
  });

  it('builds the week strip from the first day', () => {
    const days = getStripDays({ today: TODAY, firstDay: '2027-01-14', daysAhead: 9 });

    expect(days).toHaveLength(22);
    expect(days.at(0)).toBe('2027-01-14');
    expect(days.at(-1)).toBe('2027-02-04');
  });

  it('builds a Sunday-first month with the days around it', () => {
    const grid = getMonthGrid(TODAY);

    expect(grid).toHaveLength(42);
    expect(grid.at(0)).toEqual({ date: '2026-12-27', isInMonth: false });
    expect(grid.at(5)).toEqual({ date: '2027-01-01', isInMonth: true });
    expect(grid.at(-1)).toEqual({ date: '2027-02-06', isInMonth: false });
  });
});

describe('entries', () => {
  const on = (date: string) => buildEntry({ id: date, date });

  it('counts the streak up to yesterday when today is empty', () => {
    expect(getStreak([on('2027-01-22'), on('2027-01-24'), on('2027-01-25')], TODAY)).toBe(2);
    expect(getStreak([on('2027-01-24'), on('2027-01-25'), on(TODAY)], TODAY)).toBe(3);
    expect(getStreak([on('2027-01-24')], TODAY)).toBe(0);
  });

  it('counts a photo or a mood, and skips an empty page', () => {
    const entries = [buildEntry({ date: '2027-01-25', body: '', moods: ['Happy'] }), buildEntry({ date: '2027-01-24', body: '', attachments: [photo] }), buildEntry({ date: '2027-01-23', body: '' })];

    expect(getStreak(entries, TODAY)).toBe(2);
  });

  it('marks, titles and orders days', () => {
    expect(getDayMark(buildEntry({ moods: ['Happy', 'Full'] }))).toBe('good');
    expect(getDayMark(buildEntry())).toBeNull();
    expect(getEntryTitle(buildEntry({ body: 'They said yes. We got cake.' }))).toBe('They said yes');
    expect(getEntryTitle(buildEntry({ body: '', attachments: [photo] }))).toBe('A photo');
    expect(getNeighbourDays([on('2027-01-22'), on('2027-01-24'), on('2027-01-25')], '2027-01-24')).toMatchObject({ previous: { date: '2027-01-22' }, next: { date: '2027-01-25' } });
    expect(getFirstDay([on('2027-01-22')], '2027-01-14T08:00:00.000Z', TODAY)).toBe('2027-01-14');
  });
});

describe('people', () => {
  const mum = buildPerson({ birthday: '1966-01-30' });

  it('counts days to the next birthday, across the year end', () => {
    expect(getDaysUntilBirthday(mum, TODAY)).toBe(4);
    expect(getDaysUntilBirthday(mum, '2027-01-30')).toBe(0);
    expect(getDaysUntilBirthday(mum, '2027-01-31')).toBe(364);
    expect(getDaysUntilBirthday(buildPerson(), TODAY)).toBeNull();
    expect(formatBirthday('1966-01-30', TODAY)).toBe('Birthday on Saturday, 30 January');
    expect(formatBirthday('1966-05-02', TODAY)).toBe('Birthday on 2 May');
    expect(getNextBirthdayPerson([buildPerson({ id: 'b', birthday: '1990-05-02' }), mum], TODAY)).toMatchObject({ person: { id: 'person' }, days: 4 });
  });

  it('counts quiet weeks from the last contact', () => {
    const person = buildPerson({ createdAt: '2026-12-20T08:00:00.000Z' });

    expect(getWeeksQuiet({ person, entries: [], plans: [], today: TODAY })).toBe(5);
    expect(getWeeksQuiet({ person, entries: [buildEntry({ personIds: ['person'] })], plans: [], today: TODAY })).toBe(0);
  });

  it('leaves locked days out', () => {
    expect(getEntriesWith('person', [buildEntry({ personIds: ['person'], locked: true })])).toHaveLength(0);
  });
});

describe('plans', () => {
  it('finds the next timed plan today', () => {
    const plans = [buildPlan({ id: 'late', time: '17:00' }), buildPlan({ id: 'coffee', time: '11:00' }), buildPlan({ id: 'past', time: '07:00' })];

    expect(getNextPlan(plans, TODAY, 480)?.id).toBe('coffee');
    expect(getNextPlan(plans, TODAY, 1100)).toBeNull();
  });

  it('groups plans by week and month', () => {
    const groups = groupPlans([buildPlan({ id: 'rent', date: '2027-02-01' }), buildPlan({ id: 'sat', date: '2027-01-30' }), buildPlan({ id: 'old', date: '2027-01-20' })], TODAY);

    expect(groups.week.map(({ id }) => id)).toEqual(['sat']);
    expect(groups.nextMonth.map(({ id }) => id)).toEqual(['rent']);
    expect(groups.laterThisMonth).toEqual([]);
  });

  it('adds birthdays to the day', () => {
    const people = [buildPerson({ birthday: '1966-01-30', giftIdeas: [{ id: 'g', title: 'Jasmine', note: '' }] })];
    const plans = [buildPlan({ date: '2027-01-30', time: '19:00', confirmed: false })];

    expect(getDayAgenda({ date: '2027-01-30', plans, people }).map(({ title, note }) => [title, note])).toEqual([
      ['Wish Mum happy birthday', 'Reminder'],
      ['Coffee', 'Not confirmed yet'],
    ]);
    expect(getDayAgenda({ date: '2027-01-29', plans, people }).map(({ title }) => title)).toEqual(['Find Mum’s gift']);
  });

  it('splits tasks between today and active', () => {
    const steps = [{ id: 's', title: 'Step', note: '', done: false }];
    const tasks = [buildTask({ id: 'any' }), buildTask({ id: 'later', due: '2027-02-02' }), buildTask({ id: 'steps', steps }), buildTask({ id: 'someday', status: 'someday' })];

    expect(getTasksForToday(tasks, TODAY).map(({ id }) => id)).toEqual(['any']);
    expect(getActiveTasks(tasks).map(({ id }) => id)).toEqual(['steps']);
  });
});

describe('task words', () => {
  it('says when a task is due', () => {
    expect(formatDue(buildTask(), TODAY)).toBe('Any time');
    expect(formatDue(buildTask({ due: TODAY, dueTime: '11:00' }), TODAY)).toBe('Today, before 11:00');
    expect(getDueNote(buildTask({ due: TODAY, dueTime: '17:00' }), TODAY)).toBe('Before 5:00');
    expect(getDueNote(buildTask({ due: '2027-01-22' }), TODAY)).toBe('Since Friday');
    expect(getDueNote(buildTask({ due: '2027-01-25' }), TODAY)).toBe('Since yesterday');
  });

  it('says when a task was added', () => {
    expect(formatAddedMonth('2026-12-12T09:00:00', TODAY)).toBe('Added in December');
    expect(formatAddedMonth('2027-01-22T09:00:00', TODAY)).toBe('Added on Friday');
  });

  it('says how a reminder works', () => {
    expect(formatReminder({ kind: 'time', at: '10:00', repeat: 'weekly', label: '' })).toBe('At 10:00, every week');
    expect(formatReminder({ kind: 'place', at: null, repeat: 'once', label: 'When you get to the studio' })).toBe('When you get to the studio');
  });
});

describe('people', () => {
  it('puts the people to think about first', () => {
    const people = [buildPerson({ id: 'quiet' }), buildPerson({ id: 'birthday', birthday: '1966-01-30' }), buildPerson({ id: 'meeting' })];
    const plans = [buildPlan({ time: '11:00', personIds: ['meeting'] })];

    expect(sortByTouch(people, { entries: [], plans, today: TODAY }).map(({ person }) => person.id)).toEqual(['meeting', 'birthday', 'quiet']);
  });
});

describe('achievements', () => {
  const facts = { today: TODAY, entries: [buildEntry({ date: '2027-01-25' })], goals: [buildGoal()], people: [], tasks: [] };

  it('measures progress', () => {
    expect(evaluateAchievements({ ...facts, achievements: [buildAchievement()] })[0]).toMatchObject({ progress: { now: 1, of: 7 }, earnedAt: null });
  });

  it('earns when the target is reached and keeps earlier dates', () => {
    expect(evaluateAchievements({ ...facts, achievements: [buildAchievement({ key: 'fresh-start' })] })[0]?.earnedAt).toBe(TODAY);
    expect(evaluateAchievements({ ...facts, achievements: [buildAchievement({ key: 'fresh-start', earnedAt: '2027-01-14' })] })[0]?.earnedAt).toBe('2027-01-14');
  });

  it('keeps stored progress for anything it cannot measure', () => {
    expect(evaluateAchievements({ ...facts, achievements: [buildAchievement({ key: 'all-set', progress: { now: 7, of: 10 } })] })[0]?.progress).toEqual({ now: 7, of: 10 });
  });
});

describe('search', () => {
  const people = [buildPerson({ giftIdeas: [{ id: 'g', title: 'A pot of jasmine', note: '' }] })];
  const entries = [buildEntry({ title: 'Lunch', body: 'Mum couldn’t stop talking about the Jasmine.' }), buildEntry({ id: 'secret', date: '2027-01-22', title: 'Jasmine secret', locked: true })];
  const search = (query: string) => searchEverything({ query, today: TODAY, people, entries, plans: [buildPlan()], tasks: [buildTask()], goals: [buildGoal()] });

  it('matches any case, returns the matched span and never shows locked pages', () => {
    const results = search('jasmine');

    expect(results.map(({ source }) => source)).toEqual(['day', 'gift']);
    expect(results[0]?.noteMatch).toEqual({ before: '…stop talking about the ', match: 'Jasmine', after: '.' });
    expect(results[1]?.titleMatch).toEqual({ before: 'A pot of ', match: 'jasmine', after: '' });
  });

  it('needs every word, and nothing for an empty query', () => {
    expect(search('mum jasmine').map(({ source }) => source)).toEqual(['day', 'gift']);
    expect(search('mum zebra')).toEqual([]);
    expect(search('  ')).toEqual([]);
  });
});
