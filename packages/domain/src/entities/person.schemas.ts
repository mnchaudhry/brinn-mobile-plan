import { z } from 'zod';
import { dateKeySchema, recordSchema } from './base.schemas';

export const personGroupSchema = z.union([z.literal('family'), z.literal('work'), z.literal('friend'), z.literal('other')]);

export const giftIdeaSchema = z.object({ id: z.string(), title: z.string().min(1), note: z.string() });

export const personSchema = recordSchema.extend({
  name: z.string().min(1),
  group: personGroupSchema,
  relation: z.string(),
  about: z.string(),
  birthday: dateKeySchema.nullable(),
  giftIdeas: z.array(giftIdeaSchema),
  phone: z.string().nullable(),
  highlight: z.string(),
  lately: z.string(),
});
