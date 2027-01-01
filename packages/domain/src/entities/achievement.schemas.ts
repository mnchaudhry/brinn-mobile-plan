import { z } from 'zod';
import { recordSchema } from './base.schemas';

export const outfitSlotSchema = z.union([z.literal('hat'), z.literal('ear'), z.literal('eye'), z.literal('neck')]);

export const achievementSchema = recordSchema.extend({
  key: z.string(),
  name: z.string(),
  how: z.string(),
  reward: z.string(),
  slot: outfitSlotSchema,
  earnedAt: z.string().nullable(),
  progress: z.object({ now: z.number(), of: z.number() }).nullable(),
});
