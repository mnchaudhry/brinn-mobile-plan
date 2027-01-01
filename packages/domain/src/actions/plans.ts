import { z } from 'zod';
import { type Plan } from '../entities/entities.types';
import { planSchema } from '../entities/plan.schemas';
import { defineAction, succeed } from './define-action';
import { createRecord } from './records';

export const createPlan = defineAction(
  planSchema.pick({ time: true, note: true, personIds: true, confirmed: true }).partial().extend({ title: z.string().trim().min(1, 'A plan needs a title'), date: planSchema.shape.date }),
  async ({ title, date, time = null, note = '', personIds = [], confirmed = true }, deps) => {
    const plan: Plan = { ...createRecord(deps), title, date, time, note, personIds, confirmed };
    await deps.repositories.plans.save(plan);
    return succeed(plan);
  },
);
