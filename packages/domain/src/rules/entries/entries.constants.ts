import { type DayMarkName } from './entries.types';

export const MOOD_MARKS: Readonly<Record<string, DayMarkName>> = {
  happy: 'good',
  full: 'good',
  proud: 'good',
  calm: 'calm',
  tired: 'tiring',
  nervous: 'crazy',
  excited: 'crazy',
};

export const TITLE_LENGTH = 40;
