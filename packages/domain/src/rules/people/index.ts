import { type Entry, type Person } from '../../entities/entities.types';
import { daysBetween, formatDayMonth, formatWeekday, isoToDateKey } from '../dates';
import { sortNewestFirst } from '../entries';
import { GROUP_NAMES } from './people.constants';
import { type PersonContext } from './people.types';

const withYear = (birthday: string, year: number) => `${year}${birthday.slice(4)}`;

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
