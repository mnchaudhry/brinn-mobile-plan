import { achievementSchema } from '@brinn/domain/entities/achievement.schemas';
import { entrySchema } from '@brinn/domain/entities/entry.schemas';
import { goalSchema } from '@brinn/domain/entities/goal.schemas';
import { personSchema } from '@brinn/domain/entities/person.schemas';
import { planSchema } from '@brinn/domain/entities/plan.schemas';
import { settingsSchema } from '@brinn/domain/entities/settings.schemas';
import { taskSchema } from '@brinn/domain/entities/task.schemas';
import { ACHIEVEMENTS } from './achievements.constants';
import { ENTRIES } from './entries.constants';
import { GOALS } from './goals.constants';
import { PEOPLE } from './people.constants';
import { PLANS } from './plans.constants';
import { SAMPLE_SETTINGS } from './settings.constants';
import { TASKS } from './tasks.constants';

describe('fixtures', () => {
  it('match the domain schemas', () => {
    TASKS.forEach((task) => taskSchema.parse(task));
    GOALS.forEach((goal) => goalSchema.parse(goal));
    PLANS.forEach((plan) => planSchema.parse(plan));
    ENTRIES.forEach((entry) => entrySchema.parse(entry));
    PEOPLE.forEach((person) => personSchema.parse(person));
    ACHIEVEMENTS.forEach((achievement) => achievementSchema.parse(achievement));
    settingsSchema.parse(SAMPLE_SETTINGS);
  });

  it('only point at people who exist', () => {
    const known = new Set(PEOPLE.map(({ id }) => id));
    const used = [...TASKS, ...PLANS, ...ENTRIES].flatMap(({ personIds }) => personIds);

    expect(used.filter((id) => !known.has(id))).toEqual([]);
  });
});
