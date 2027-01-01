import { z } from 'zod';
import { dateKeySchema, recordSchema } from './base.schemas';

export const horizonSchema = z.union([z.literal('week'), z.literal('month'), z.literal('year')]);

export const goalSchema = recordSchema.extend({
  title: z.string().min(1),
  horizon: horizonSchema,
  checkIns: z.array(dateKeySchema),
  unit: z.string(),
});
