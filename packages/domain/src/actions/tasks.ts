import { z } from 'zod';
import { type Task, type TaskStatus } from '../entities/entities.types';
import { reminderSchema, taskSchema } from '../entities/task.schemas';
import { type ActionDeps } from './actions.types';
import { defineAction, succeed } from './define-action';
import { changeRecord, createRecord } from './records';

const idSchema = z.object({ id: z.string() });
const titleSchema = z.string().trim().min(1, 'A task needs a title');

const changeStatus = (status: TaskStatus) => defineAction(idSchema, ({ id }, deps) => changeRecord(deps.repositories.tasks, id, deps, (task) => ({ ...task, status })));

export const createTask = defineAction(
  taskSchema.pick({ due: true, dueTime: true, personIds: true, reminder: true }).partial().extend({ title: titleSchema }),
  async ({ title, due = null, dueTime = null, personIds = [], reminder = null }, deps: ActionDeps) => {
    const task: Task = { ...createRecord(deps), title, due, dueTime, personIds, reminder, steps: [], status: 'active', waitingNote: '' };
    await deps.repositories.tasks.save(task);
    return succeed(task);
  },
);

export const updateTask = defineAction(
  taskSchema.pick({ due: true, dueTime: true, personIds: true, waitingNote: true }).partial().extend({ id: z.string(), title: titleSchema.optional() }),
  ({ id, ...changes }, deps) => changeRecord(deps.repositories.tasks, id, deps, (task) => ({ ...task, ...changes, title: changes.title ?? task.title })),
);

export const completeTask = changeStatus('done');

export const reopenTask = changeStatus('active');

export const dropTask = changeStatus('dropped');

export const toggleStep = defineAction(z.object({ taskId: z.string(), stepId: z.string() }), ({ taskId, stepId }, deps) =>
  changeRecord(deps.repositories.tasks, taskId, deps, (task) => ({ ...task, steps: task.steps.map((step) => (step.id === stepId ? { ...step, done: !step.done } : step)) })),
);

export const setReminder = defineAction(z.object({ taskId: z.string(), reminder: reminderSchema }), ({ taskId, reminder }, deps) =>
  changeRecord(deps.repositories.tasks, taskId, deps, (task) => ({ ...task, reminder })),
);

export const clearReminder = defineAction(z.object({ taskId: z.string() }), ({ taskId }, deps) => changeRecord(deps.repositories.tasks, taskId, deps, (task) => ({ ...task, reminder: null })));
