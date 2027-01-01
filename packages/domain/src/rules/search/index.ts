import { formatShortDay } from '../dates';
import { getEntryTitle, sortNewestFirst } from '../entries';
import { formatBirthday, getDaysUntilBirthday, getRelationName } from '../people';
import { getPlanNote, sortPlans } from '../plans';
import { countOf, formatTime } from '../times';
import { LEAD_KEPT, LEAD_LENGTH } from './search.constants';
import { type SearchInput, type SearchItem, type SearchKind, type SearchResult, type TextMatch } from './search.types';

const joinSentences = (parts: readonly string[]) => parts.filter((part) => part.length > 0).join('. ');

const toPersonItems = ({ people, today }: SearchInput): SearchItem[] =>
  people.map((person) => {
    const days = getDaysUntilBirthday(person, today);
    const isSoon = days !== null && days < 7 && person.birthday !== null;
    const gift = person.giftIdeas[0]?.title;
    const note = isSoon && person.birthday ? joinSentences([formatBirthday(person.birthday, today), gift ? `Gift idea: ${gift}` : '']) : joinSentences([getRelationName(person), person.lately || person.about]);
    return { id: `person-${person.id}`, kind: 'person', source: 'person', targetId: person.id, title: person.name, note, label: '' };
  });

const getPlanLabel = (date: string, today: string) => (date === today ? 'Today' : formatShortDay(date));

const toPlanItems = ({ plans, tasks, goals, today }: SearchInput): SearchItem[] => [
  ...sortPlans(plans)
    .filter(({ date }) => date >= today)
    .map(
      (plan): SearchItem => ({
        id: `plan-${plan.id}`,
        kind: 'plan',
        source: 'plan',
        targetId: plan.date,
        title: plan.title,
        note: [plan.time ? formatTime(plan.time) : '', getPlanNote(plan)].filter(Boolean).join(', '),
        label: getPlanLabel(plan.date, today),
      }),
    ),
  ...tasks
    .filter(({ status }) => status !== 'dropped')
    .map(
      (task): SearchItem => ({
        id: `task-${task.id}`,
        kind: 'plan',
        source: 'task',
        targetId: task.id,
        title: task.title,
        note: task.status === 'done' ? 'Done' : task.waitingNote || task.steps.find(({ done }) => !done)?.title || 'To do',
        label: 'Task',
      }),
    ),
  ...goals.map((goal): SearchItem => ({ id: `goal-${goal.id}`, kind: 'plan', source: 'goal', targetId: goal.id, title: goal.title, note: countOf(goal.checkIns.length, goal.unit || 'time'), label: 'Goal' })),
];

const toDayItems = ({ entries }: SearchInput): SearchItem[] =>
  sortNewestFirst(entries)
    .filter(({ locked }) => !locked)
    .map((entry) => ({ id: `day-${entry.id}`, kind: 'day', source: 'day', targetId: entry.date, title: getEntryTitle(entry), note: entry.body, label: formatShortDay(entry.date) }));

const toSavedItems = ({ people }: SearchInput): SearchItem[] =>
  people.flatMap((person): SearchItem[] => [
    ...person.giftIdeas.map(
      (idea): SearchItem => ({ id: `gift-${idea.id}`, kind: 'saved', source: 'gift', targetId: person.id, title: idea.title, note: joinSentences([`Gift idea for ${person.name}`, idea.note]), label: 'Gift idea' }),
    ),
    ...(person.about ? [{ id: `about-${person.id}`, kind: 'saved', source: 'about', targetId: person.id, title: person.about, note: `About ${person.name}`, label: 'To remember' } satisfies SearchItem] : []),
  ]);

export const getSearchItems = (input: SearchInput): SearchItem[] => [...toPersonItems(input), ...toPlanItems(input), ...toDayItems(input), ...toSavedItems(input)];

const getWords = (query: string) => query.trim().toLowerCase().split(/\s+/).filter(Boolean);

const findMatch = (text: string, query: string): TextMatch => {
  const lower = text.toLowerCase();
  const whole = query.trim().toLowerCase();
  const word = lower.includes(whole) ? whole : getWords(query).find((part) => lower.includes(part));
  if (!word) return { before: text, match: '', after: '' };
  const start = lower.indexOf(word);
  const cut = start > LEAD_LENGTH ? text.lastIndexOf(' ', start - LEAD_KEPT) : -1;
  return { before: cut > 0 ? `…${text.slice(cut + 1, start)}` : text.slice(0, start), match: text.slice(start, start + word.length), after: text.slice(start + word.length) };
};

export const searchEverything = (input: SearchInput): SearchResult[] => {
  const words = getWords(input.query);
  if (words.length === 0) return [];
  return getSearchItems(input)
    .filter(({ title, note }) => {
      const text = `${title} ${note}`.toLowerCase();
      return words.every((word) => text.includes(word));
    })
    .map((item) => ({ ...item, titleMatch: findMatch(item.title, input.query), noteMatch: findMatch(item.note, input.query) }));
};

export const countKinds = (results: readonly SearchResult[]): Record<SearchKind, number> => {
  const count = (kind: SearchKind) => results.filter((result) => result.kind === kind).length;
  return { person: count('person'), plan: count('plan'), day: count('day'), saved: count('saved') };
};
