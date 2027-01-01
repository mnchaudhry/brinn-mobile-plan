import { z } from 'zod';
import { dateKeySchema, recordSchema } from './base.schemas';

export const attachmentSchema = z.object({
  id: z.string(),
  kind: z.union([z.literal('photo'), z.literal('file'), z.literal('voice')]),
  uri: z.string(),
  name: z.string(),
  meta: z.number().nullable(),
});

export const entrySchema = recordSchema.extend({
  date: dateKeySchema,
  title: z.string(),
  body: z.string(),
  moods: z.array(z.string()),
  personIds: z.array(z.string()),
  attachments: z.array(attachmentSchema),
  locked: z.boolean(),
});
