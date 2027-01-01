import { z } from 'zod';
import { dateKeySchema, recordSchema, timeSchema } from './base.schemas';

export const planSchema = recordSchema.extend({
  title: z.string().min(1),
  date: dateKeySchema,
  time: timeSchema.nullable(),
  note: z.string(),
  personIds: z.array(z.string()),
  confirmed: z.boolean(),
});
