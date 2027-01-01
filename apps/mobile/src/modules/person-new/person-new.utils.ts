import { type Person } from '@brinn/domain/entities/entities.types';
import { isUntold } from '@brinn/domain/rules/people/index';
import { type PersonDraft } from './person-new.types';

export const createDraft = (person?: Person): PersonDraft => ({
  name: person?.name ?? '',
  group: person && !isUntold(person) ? person.group : null,
  relation: person?.relation ?? '',
  about: person?.about ?? '',
  phone: person?.phone ?? null,
  birthday: person?.birthday ?? null,
});
