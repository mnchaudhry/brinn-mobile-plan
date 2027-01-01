import { type PersonGroup } from '@brinn/domain/entities/entities.types';

export type PeopleFilter = 'all' | Exclude<PersonGroup, 'other'>;
