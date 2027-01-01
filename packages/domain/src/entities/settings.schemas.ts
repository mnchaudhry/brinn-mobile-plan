import { z } from 'zod';
import { minutesSchema, recordSchema } from './base.schemas';

export const themeModeSchema = z.union([z.literal('light'), z.literal('dark'), z.literal('auto')]);

export const mascotShapeSchema = z.union([z.literal('rocky'), z.literal('tide'), z.literal('ember'), z.literal('bloom')]);

export const settingsSchema = recordSchema.extend({
  themeMode: themeModeSchema,
  mascot: mascotShapeSchema,
  mascotColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .nullable(),
  mascotName: z.string(),
  userName: z.string(),
  email: z.string(),
  avatarUri: z.string().nullable(),
  morningAt: minutesSchema.nullable(),
  eveningAt: minutesSchema.nullable(),
  faceLock: z.boolean(),
  onboardedAt: z.string().nullable(),
  wearing: z.string().nullable(),
});
