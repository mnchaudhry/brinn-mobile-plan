import { type Task } from '@brinn/domain/entities/entities.types';
import { getNextStep } from '@brinn/domain/rules/plans/index';
import { uncapitalise } from '@brinn/domain/rules/times/index';

export const getNextLine = (task: Task) => {
  const step = getNextStep(task);
  return step ? `Next: ${uncapitalise(step.title)}` : 'All steps done';
};
