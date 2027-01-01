import { z } from 'zod';
import { type Person } from '../entities/entities.types';
import { personSchema } from '../entities/person.schemas';
import { defineAction, succeed } from './define-action';
import { changeRecord, createRecord } from './records';

const nameSchema = z.string().trim().min(1, 'A person needs a name');
const detailsSchema = personSchema.pick({ group: true, relation: true, about: true, birthday: true, giftIdeas: true, phone: true }).partial();

export const addPerson = defineAction(detailsSchema.extend({ name: nameSchema }), async (input, deps) => {
  const { name, group = 'other', relation = '', about = '', birthday = null, giftIdeas = [], phone = null } = input;
  const person: Person = { ...createRecord(deps), name, group, relation, about, birthday, giftIdeas, phone, highlight: '', lately: '' };
  await deps.repositories.people.save(person);
  return succeed(person);
});

export const updatePerson = defineAction(detailsSchema.extend({ id: z.string(), name: nameSchema.optional() }), ({ id, ...changes }, deps) =>
  changeRecord(deps.repositories.people, id, deps, (person) => ({ ...person, ...changes, name: changes.name ?? person.name })),
);
