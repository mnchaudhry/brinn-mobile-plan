import { type Person, type PersonGroup } from '@brinn/domain/entities/entities.types';

export interface PersonDraft extends Pick<Person, 'name' | 'relation' | 'about' | 'phone' | 'birthday'> {
  group: PersonGroup | null;
}
