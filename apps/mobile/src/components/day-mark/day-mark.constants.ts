import { type DayMarkName } from '@brinn/domain/rules/entries/entries.types';
import { type ColorName } from '@brinn/tokens/colors.types';
import { type VectorShape } from '../vector/vector.types';

export const DAY_MARK_COLORS: Record<DayMarkName, ColorName> = { crazy: 'violet', good: 'yellow', calm: 'calm', tiring: 'soft2' };

export const DAY_MARK_INKS: Record<DayMarkName, ColorName> = { crazy: 'violetInk', good: 'amber', calm: 'calmInk', tiring: 'muted' };

export const DAY_MARK_SHAPES: Record<DayMarkName, readonly VectorShape[]> = {
  crazy: [{ d: 'M3 12L8 6l4 8 5-8 3 9 6-10 2 10 6-8 3 6 6-7', stroke: 'current', strokeWidth: 1.9, isRound: true }],
  good: [
    { d: 'M14 16a9 9 0 0118 0z', fill: 'current' },
    { d: 'M9.5 12.5L7 11M36.5 12.5L39 11M14.5 6.5L13 4.5M31.5 6.5L33 4.5', stroke: 'current', strokeWidth: 1.8, isRound: true },
  ],
  calm: [
    { d: 'M-2 9c6-4 10-4 16 0s10 4 16 0 10-4 18 0', stroke: 'current', strokeWidth: 2, isRound: true },
    { d: 'M-2 14c6-4 10-4 16 0s10 4 16 0 10-4 18 0', stroke: 'current', strokeWidth: 2, isRound: true, opacity: 0.45 },
  ],
  tiring: [{ d: 'M-2 5c10 0 14 8 25 8s15 0 25 0', stroke: 'current', strokeWidth: 2, isRound: true }],
};
