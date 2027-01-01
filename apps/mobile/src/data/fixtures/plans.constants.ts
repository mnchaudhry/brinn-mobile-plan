import { type Plan } from '@brinn/domain/entities/entities.types';

export const PLANS: readonly Plan[] = [
  { id: 'coffee', createdAt: '2027-01-22T10:00:00', updatedAt: '2027-01-22T10:00:00', deletedAt: null, title: 'Coffee with Bilal', date: '2027-01-26', time: '11:00', note: 'About the new client', personIds: ['bilal'], confirmed: true },
  { id: 'run', createdAt: '2027-01-22T10:00:00', updatedAt: '2027-01-22T10:00:00', deletedAt: null, title: 'Maybe a run', date: '2027-01-28', time: '17:30', note: 'Your fifth since the 14th', personIds: [], confirmed: true },
  { id: 'dinner', createdAt: '2027-01-22T10:00:00', updatedAt: '2027-01-22T10:00:00', deletedAt: null, title: 'Dinner at Mum’s', date: '2027-01-30', time: '19:00', note: 'At hers', personIds: ['mum'], confirmed: false },
  { id: 'rent', createdAt: '2027-01-22T10:00:00', updatedAt: '2027-01-22T10:00:00', deletedAt: null, title: 'Rent goes out', date: '2027-02-01', time: null, note: 'A reminder', personIds: [], confirmed: true },
];
