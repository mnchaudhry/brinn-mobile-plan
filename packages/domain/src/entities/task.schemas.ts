import { z } from 'zod';
import { dateKeySchema, recordSchema, timeSchema } from './base.schemas';

export const stepSchema = z.object({ id: z.string(), title: z.string().min(1), note: z.string(), done: z.boolean() });

export const reminderSchema = z.object({
  kind: z.union([z.literal('time'), z.literal('place'), z.literal('after')]),
  at: timeSchema.nullable(),
  repeat: z.union([z.literal('once'), z.literal('weekly'), z.literal('monthly')]),
  label: z.string(),
});

export const taskStatusSchema = z.union([z.literal('active'), z.literal('waiting'), z.literal('done'), z.literal('dropped'), z.literal('someday')]);

export const taskSchema = recordSchema.extend({
  title: z.string().min(1),
  due: dateKeySchema.nullable(),
  dueTime: timeSchema.nullable(),
  steps: z.array(stepSchema),
  reminder: reminderSchema.nullable(),
  personIds: z.array(z.string()),
  status: taskStatusSchema,
  waitingNote: z.string(),
});
