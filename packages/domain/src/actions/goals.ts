import { z } from 'zod';
import { type Goal } from '../entities/entities.types';
import { horizonSchema } from '../entities/goal.schemas';
import { defineAction, succeed } from './define-action';
import { createRecord } from './records';

export const createGoal = defineAction(z.object({ title: z.string().trim().min(1, 'A goal needs a title'), horizon: horizonSchema }), async ({ title, horizon }, deps) => {
  const goal: Goal = { ...createRecord(deps), title, horizon, checkIns: [], unit: '' };
  await deps.repositories.goals.save(goal);
  return succeed(goal);
});
