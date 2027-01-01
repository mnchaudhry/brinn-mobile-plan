import { type Entry } from '../../entities/entities.types';
import { addDaysToKey, isoToDateKey } from '../dates';
import { MOOD_MARKS, TITLE_LENGTH } from './entries.constants';
import { type DayMarkName, type NeighbourDays } from './entries.types';

export const isWritten = (entry: Entry) => entry.body.length > 0 || entry.moods.length > 0 || entry.attachments.length > 0;

export const sortNewestFirst = (entries: readonly Entry[]) => [...entries].sort((a, b) => b.date.localeCompare(a.date));

export const getDayMark = (entry: Entry): DayMarkName | null => entry.moods.map((mood) => MOOD_MARKS[mood.toLowerCase()]).find((mark) => mark !== undefined) ?? null;

export const getEntryPhoto = (entry: Entry) => entry.attachments.find(({ kind }) => kind === 'photo') ?? null;

export const getEntryVoice = (entry: Entry) => entry.attachments.find(({ kind }) => kind === 'voice') ?? null;

const splitSentences = (text: string) => text.split(/(?<=[.!?])\s|\n/).map((sentence) => sentence.trim());

const clipSentence = (sentence: string) => (sentence.length <= TITLE_LENGTH ? sentence.replace(/\.$/, '') : `${sentence.slice(0, sentence.lastIndexOf(' ', TITLE_LENGTH))}…`);

const getFirstSentence = (text: string) => clipSentence(splitSentences(text)[0] ?? '');

export const getEntryTitle = (entry: Entry) => {
  if (entry.title) return entry.title;
  if (entry.body) return getFirstSentence(entry.body);
  const kind = entry.attachments[0]?.kind;
  if (kind === 'voice') return 'A voice note';
  if (kind === 'photo') return 'A photo';
  return kind === 'file' ? 'A file' : 'How you felt';
};

export const getMention = (entry: Entry, name: string) => {
  const mention = clipSentence(splitSentences(entry.body).find((sentence) => sentence.toLowerCase().includes(name.toLowerCase())) ?? entry.body.split('\n')[0] ?? '');
  return mention === getEntryTitle(entry) ? '' : mention;
};

export const getNeighbourDays = (entries: readonly Entry[], date: string): NeighbourDays => {
  const sorted = sortNewestFirst(entries);
  return { previous: sorted.find((entry) => entry.date < date) ?? null, next: sorted.filter((entry) => entry.date > date).at(-1) ?? null };
};

export const getFirstDay = (entries: readonly Entry[], onboardedAt: string | null, today: string) => {
  const days = [...entries.map(({ date }) => date), onboardedAt ? isoToDateKey(onboardedAt) : today];
  return days.sort()[0] ?? today;
};

export const getStreak = (entries: readonly Entry[], today: string) => {
  const written = new Set(entries.filter(isWritten).map(({ date }) => date));
  let day = written.has(today) ? today : addDaysToKey(today, -1);
  let length = 0;
  while (written.has(day)) {
    length += 1;
    day = addDaysToKey(day, -1);
  }
  return length;
};
