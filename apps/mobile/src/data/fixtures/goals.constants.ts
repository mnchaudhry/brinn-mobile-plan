import { type Goal } from '@brinn/domain/entities/entities.types';

export const GOALS: readonly Goal[] = [
  { id: 'running', createdAt: '2027-01-14T20:00:00', updatedAt: '2027-01-14T20:00:00', deletedAt: null, title: 'Running again', horizon: 'year', checkIns: ['2027-01-16', '2027-01-19', '2027-01-22', '2027-01-25'], unit: 'run' },
  { id: 'reading', createdAt: '2027-01-18T20:00:00', updatedAt: '2027-01-18T20:00:00', deletedAt: null, title: 'Reading before bed', horizon: 'year', checkIns: ['2027-01-20', '2027-01-21', '2027-01-23'], unit: 'night' },
];
