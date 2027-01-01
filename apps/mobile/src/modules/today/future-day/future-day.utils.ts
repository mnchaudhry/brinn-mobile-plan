import { type Goal } from '@brinn/domain/entities/entities.types';
import { addDaysToKey, formatWeekday } from '@brinn/domain/rules/dates';
import { getWeekDays } from '@brinn/domain/rules/days/index';
import { getBirthdaysOn, getDayAgenda, getPlanNote, getUntimedPlansSoon } from '@brinn/domain/rules/plans/index';
import { capitalise, countOf, formatTime } from '@brinn/domain/rules/times/index';
import { type IconName } from '@/components/icon/icon.types';
import { type FutureDayInput, type FutureDayReminder, type FutureDayView } from './future-day.types';

const getPlanIcon = (title: string): IconName => (/\b(rent|bills?|pay)\b/i.test(title) ? 'money' : 'calendar');

const getGoalNudge = (goals: readonly Goal[], today: string) => {
  const lastWeek = getWeekDays(addDaysToKey(today, -7));
  const goal = [...goals].sort((a, b) => a.checkIns.length - b.checkIns.length)[0];
  if (!goal) return null;
  const count = goal.checkIns.filter((day) => lastWeek.includes(day)).length;
  return { title: goal.title, note: `${countOf(count, goal.unit || 'time')} last week` };
};

export const getFutureDayView = ({ date, today, plans, people, goals, tasks }: FutureDayInput): FutureDayView => {
  const empty: FutureDayView = { title: 'Nothing planned yet', note: '', birthdays: [], giftPerson: null, goal: null, agenda: [], reminders: [] };
  const birthdays = getBirthdaysOn({ people, date });
  const items = getDayAgenda({ date, plans, people }).filter(({ id }) => !id.startsWith('gift-'));
  const timed = items.filter(({ time }) => time !== null);
  const untimed = items.filter(({ time }) => time === null);
  const dueTasks = tasks
    .filter((task) => task.status === 'active' && task.due === date && !birthdays.some(({ id }) => task.personIds.includes(id)))
    .map(({ id, title, dueTime }): FutureDayReminder => ({ id, title, icon: 'checkTall', note: dueTime ? `Before ${formatTime(dueTime)}` : 'To do' }));
  const reminders = [...dueTasks, ...untimed.map(({ id, title, note }) => ({ id, title, note, icon: getPlanIcon(title) }))];
  if (birthdays.length > 0) return { ...empty, birthdays, agenda: timed, reminders };

  const giftPerson = getBirthdaysOn({ people, date: addDaysToKey(date, 1) }).find(({ giftIdeas }) => giftIdeas.length > 0);
  if (giftPerson) {
    const soon = getUntimedPlansSoon(plans, date, 3).map((plan) => ({ id: plan.id, title: `${plan.title} ${formatWeekday(plan.date)}`, note: getPlanNote(plan), icon: getPlanIcon(plan.title) }));
    return { ...empty, title: `Last day to find ${giftPerson.name}’s gift`, giftPerson, agenda: timed, reminders: [...reminders, ...soon] };
  }

  const first = timed[0];
  if (first?.time) return { ...empty, title: `${capitalise(first.title.replace(/^maybe (an? )?/i, ''))} at ${formatTime(first.time)}`, agenda: timed, reminders };
  const main = untimed[0];
  if (main) return { ...empty, title: `${main.title} today`, note: main.note ? `${main.note}.` : '', reminders: reminders.filter(({ id }) => id !== main.id) };
  if (dueTasks.length > 0) return { ...empty, reminders: dueTasks };
  if (getBirthdaysOn({ people, date: addDaysToKey(date, -1) }).length > 0) return { ...empty, note: 'A slow day after the birthday.' };
  return { ...empty, goal: date === addDaysToKey(today, 1) ? getGoalNudge(goals, today) : null };
};
