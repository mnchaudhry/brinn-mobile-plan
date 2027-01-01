import { type Entry } from '../../entities/entities.types';

export type DayMarkName = 'crazy' | 'good' | 'calm' | 'tiring';

export interface NeighbourDays {
  previous: Entry | null;
  next: Entry | null;
}
