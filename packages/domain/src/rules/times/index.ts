import { NUMBER_WORDS } from './times.constants';

export const timeToMinutes = (time: string) => {
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export const minutesToTime = (total: number) => `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;

export const formatMinutes = (total: number) => {
  const hours = Math.floor(total / 60) % 24;
  return `${hours % 12 || 12}:${String(total % 60).padStart(2, '0')}`;
};

export const formatMinutesWithPeriod = (total: number) => `${formatMinutes(total)} ${total % 1440 < 720 ? 'am' : 'pm'}`;

export const formatTime = (time: string) => formatMinutes(timeToMinutes(time));

export const formatDuration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

export const toNumberWord = (value: number) => NUMBER_WORDS[value] ?? String(value);

export const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const uncapitalise = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

export const countOf = (value: number, singular: string, plural = `${singular}s`) => `${capitalise(toNumberWord(value))} ${value === 1 ? singular : plural}`;
