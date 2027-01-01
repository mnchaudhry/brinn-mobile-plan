import { type Entry, type GiftIdea, type Person } from '../../entities/entities.types';
import { daysBetween, formatDayMonth, formatRelativeDay, formatWeekday, isoToDateKey } from '../dates';
import { sortNewestFirst } from '../entries';
import { countOf, formatTime, toNumberWord } from '../times';
import { GROUP_NAMES, QUIET_WEEKS, SOON_DAYS, TOUCH_ORDER } from './people.constants';
import { type PersonContext, type PersonTouch } from './people.types';

const isLeapYear = (year: number) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

const withYear = (birthday: string, year: number) => `${year}${birthday.endsWith('-02-29') && !isLeapYear(year) ? '-02-28' : birthday.slice(4)}`;

export const getNextBirthday = (birthday: string, today: string) => {
  const year = Number(today.slice(0, 4));
  const thisYear = withYear(birthday, year);
  return thisYear >= today ? thisYear : withYear(birthday, year + 1);
};

export const getDaysUntilBirthday = (person: Person, today: string) => (person.birthday ? daysBetween(today, getNextBirthday(person.birthday, today)) : null);

export const getNextBirthdayPerson = (people: readonly Person[], today: string) => {
  const upcoming = people.flatMap((person) => {
    const days = getDaysUntilBirthday(person, today);
    return days === null ? [] : [{ person, days }];
  });
  return upcoming.sort((a, b) => a.days - b.days)[0] ?? null;
};

export const getEntriesWith = (personId: string, entries: readonly Entry[]) => sortNewestFirst(entries).filter((entry) => !entry.locked && entry.personIds.includes(personId));

export const getLastContact = ({ person, entries, plans, today }: PersonContext) => {
  const dates = [
    ...entries.filter(({ personIds }) => personIds.includes(person.id)).map(({ date }) => date),
    ...plans.filter(({ personIds, date }) => personIds.includes(person.id) && date <= today).map(({ date }) => date),
  ];
  return dates.sort().at(-1) ?? isoToDateKey(person.createdAt);
};

export const getWeeksQuiet = (context: PersonContext) => Math.max(0, Math.floor(daysBetween(getLastContact(context), context.today) / 7));

export const getRelationName = ({ group, relation }: Person) => (group === 'other' && relation ? relation : GROUP_NAMES[group]);

export const formatBirthday = (birthday: string, today: string) => {
  const next = getNextBirthday(birthday, today);
  const days = daysBetween(today, next);
  if (days === 0) return 'Birthday today';
  return days < 7 ? `Birthday on ${formatWeekday(next)}, ${formatDayMonth(next)}` : `Birthday on ${formatDayMonth(next)}`;
};

const hasBeenSeen = ({ person, entries, plans, today }: PersonContext) =>
  entries.some(({ personIds }) => personIds.includes(person.id)) || plans.some(({ personIds, date }) => personIds.includes(person.id) && date <= today);

export const getPersonTouch = (context: PersonContext): PersonTouch => {
  const { person, plans, today } = context;
  const meeting = plans.find(({ personIds, date }) => personIds.includes(person.id) && date === today);
  if (meeting) return { kind: 'meeting', note: meeting.time ? `Today, ${formatTime(meeting.time)}` : 'Today' };
  const days = getDaysUntilBirthday(person, today);
  if (days !== null && days < SOON_DAYS && person.birthday) return { kind: 'birthday', note: formatRelativeDay(getNextBirthday(person.birthday, today), today) };
  const weeks = getWeeksQuiet(context);
  if (weeks > 0) return { kind: 'quiet', note: `${countOf(weeks, 'week')} ago` };
  return hasBeenSeen(context) ? { kind: 'recent', note: formatRelativeDay(getLastContact(context), today) } : { kind: 'new', note: 'Just added' };
};

export const sortByTouch = (people: readonly Person[], context: Omit<PersonContext, 'person'>) =>
  people.map((person) => ({ person, touch: getPersonTouch({ ...context, person }) })).sort((a, b) => TOUCH_ORDER.indexOf(a.touch.kind) - TOUCH_ORDER.indexOf(b.touch.kind));

export const getAboutLead = ({ about }: Person) => about.split(/[,.]/)[0]?.trim() ?? '';

export const getShortFact = (person: Person, today: string) => {
  const days = getDaysUntilBirthday(person, today);
  if (days === null || days >= SOON_DAYS || !person.birthday) return getRelationName(person);
  return days === 0 ? 'Birthday today' : `Birthday on ${formatWeekday(getNextBirthday(person.birthday, today))}`;
};

export const getLongestQuiet = (people: readonly Person[], context: Omit<PersonContext, 'person'>) => {
  const quiet = people.map((person) => ({ person, weeks: getWeeksQuiet({ ...context, person }) })).filter(({ weeks }) => weeks >= QUIET_WEEKS);
  return quiet.sort((a, b) => b.weeks - a.weeks)[0] ?? null;
};

export const formatQuiet = (weeks: number) => `Quiet for ${toNumberWord(weeks)} ${weeks === 1 ? 'week' : 'weeks'}`;

export const formatBirthdayTitle = ({ name }: Person, days: number, next: string) => {
  if (days < 2) return `${name}’s birthday is ${days === 0 ? 'today' : 'tomorrow'}`;
  return `${name}’s birthday is ${days < SOON_DAYS ? formatWeekday(next) : formatDayMonth(next)}`;
};

export const isUntold = ({ group, relation, about }: Person) => group === 'other' && !relation && !about;

export const getPersonNote = (context: PersonContext) => {
  const { person, plans, today } = context;
  if (isUntold(person)) return 'Added. Tell me who they are';
  const isMeeting = plans.some(({ personIds, date }) => personIds.includes(person.id) && date === today);
  return [getRelationName(person), isMeeting ? 'You’re meeting today' : person.lately].filter(Boolean).join('. ');
};

export const getGiftEntry = ({ title }: GiftIdea, entries: readonly Entry[]) => {
  const subject = title.split(' ').at(-1)?.toLowerCase();
  return subject ? (entries.find(({ title: name, body }) => `${name} ${body}`.toLowerCase().includes(subject)) ?? null) : null;
};
