import { z } from 'zod';

export const dateKeySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const timeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

export const minutesSchema = z.number().int().min(0).max(1439);

export const recordSchema = z.object({
  id: z.string().min(1),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
});
