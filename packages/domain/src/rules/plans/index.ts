import { addMonths, endOfWeek, parseISO } from 'date-fns';
import { type Plan, type Reminder, type Task } from '../../entities/entities.types';
import { addDaysToKey, daysBetween, formatRelativeDay, formatMonth, isoToDateKey, toDateKey } from '../dates';
import { formatTime, timeToMinutes, uncapitalise } from '../times';
import { REPEAT_TEXT } from './plans.constants';
import { type AgendaInput, type AgendaItem, type PlanGroups } from './plans.types';

const byTime = (a: { time: string | null }, b: { time: string | null }) => (a.time ?? '').localeCompare(b.time ?? '');

export const sortPlans = (plans: readonly Plan[]) => [...plans].sort((a, b) => a.date.localeCompare(b.date) || byTime(a, b));

export const getPlansOn = (plans: readonly Plan[], date: string) => sortPlans(plans).filter((plan) => plan.date === date);

export const getNextPlan = (plans: readonly Plan[], today: string, minutesNow: number) =>
  getPlansOn(plans, today).find(({ time }) => time !== null && timeToMinutes(time) >= minutesNow) ?? null;

export const getPlanNote = (plan: Plan) => (plan.confirmed ? plan.note : 'Not confirmed yet');

export const isTentative = ({ confirmed, title }: Plan) => !confirmed || /^maybe\b/i.test(title);

export const groupPlans = (plans: readonly Plan[], today: string): PlanGroups => {
  const weekEnd = toDateKey(endOfWeek(parseISO(today), { weekStartsOn: 1 }));
  const month = today.slice(0, 7);
  const nextMonth = toDateKey(addMonths(parseISO(`${month}-01`), 1)).slice(0, 7);
  const upcoming = sortPlans(plans).filter(({ date }) => date >= today);
  return {
    week: upcoming.filter(({ date }) => date <= weekEnd && date.startsWith(month)),
    laterThisMonth: upcoming.filter(({ date }) => date > weekEnd && date.startsWith(month)),
    nextMonth: upcoming.filter(({ date }) => date.startsWith(nextMonth)),
  };
};

export const getBirthdaysOn = ({ people, date }: Pick<AgendaInput, 'people' | 'date'>) => people.filter(({ birthday }) => birthday?.slice(5) === date.slice(5));

export const getDayAgenda = ({ date, plans, people }: AgendaInput): AgendaItem[] => {
  const birthdays = getBirthdaysOn({ people, date }).map(({ id, name }) => ({
    id: `birthday-${id}`,
    time: '09:00',
    title: `Wish ${name} happy birthday`,
    note: 'Reminder',
    isReminder: true,
    personId: id,
    planId: null,
  }));
  const gifts = getBirthdaysOn({ people, date: addDaysToKey(date, 1) })
    .filter(({ giftIdeas }) => giftIdeas.length > 0)
    .map(({ id, name }) => ({ id: `gift-${id}`, time: null, title: `Find ${name}’s gift`, note: 'Last day before the birthday', isReminder: true, personId: id, planId: null }));
  const planned = getPlansOn(plans, date).map((plan) => ({
    id: plan.id,
    time: plan.time,
    title: plan.title,
    note: getPlanNote(plan),
    isReminder: false,
    personId: plan.personIds[0] ?? null,
    planId: plan.id,
  }));
  return [...gifts, ...birthdays, ...planned].sort(byTime);
};

const isOpenToday = ({ status, updatedAt }: Task, today: string) => status === 'active' || (status === 'done' && isoToDateKey(updatedAt) === today);

export const getTasksForToday = (tasks: readonly Task[], today: string) => tasks.filter((task) => isOpenToday(task, today) && task.steps.length === 0 && (task.due === null || task.due <= today));

export const getSmallThings = (tasks: readonly Task[], today: string) => tasks.filter((task) => isOpenToday(task, today) && task.steps.length === 0 && (task.due === null || task.due > today));

export const getActiveTasks = (tasks: readonly Task[]) =>
  tasks.filter(({ status, steps }) => status === 'active' && steps.length > 0).sort((a, b) => (a.due ?? '9999').localeCompare(b.due ?? '9999') || (a.dueTime ?? '99').localeCompare(b.dueTime ?? '99'));

export const getNextStep = (task: Task) => task.steps.find(({ done }) => !done) ?? null;

const uncapitaliseDay = (day: string) => (day === 'Yesterday' ? uncapitalise(day) : day);

export const formatDue = ({ due, dueTime }: Task, today: string) => {
  if (due === null) return 'Any time';
  const day = formatRelativeDay(due, today);
  return dueTime ? `${day}, before ${formatTime(dueTime)}` : day;
};

export const getDueNote = (task: Task, today: string) => {
  const { due, dueTime } = task;
  if (due === today && dueTime) return `Before ${formatTime(dueTime)}`;
  if (due !== null && due < today) return `Since ${uncapitaliseDay(formatRelativeDay(due, today))}`;
  return formatDue(task, today);
};

export const getRelatedTask = (plan: Plan, tasks: readonly Task[]) =>
  getActiveTasks(tasks).find(({ due, personIds }) => due === plan.date && personIds.some((id) => plan.personIds.includes(id))) ?? null;

export const getUntimedPlansSoon = (plans: readonly Plan[], date: string, days: number) =>
  sortPlans(plans).filter((plan) => plan.time === null && plan.date > date && daysBetween(date, plan.date) <= days);

export const formatReminder = ({ kind, at, repeat, label }: Reminder) => `${kind === 'time' && at ? `At ${formatTime(at)}` : label}${REPEAT_TEXT[repeat]}`;

export const formatAdded = (createdAt: string, today: string) => {
  const day = formatRelativeDay(isoToDateKey(createdAt), today);
  return day === 'Today' || day === 'Yesterday' ? day : `On ${day}`;
};

export const formatAddedMonth = (createdAt: string, today: string) => {
  const day = isoToDateKey(createdAt);
  return day.slice(0, 7) === today.slice(0, 7) ? `Added ${uncapitalise(formatAdded(createdAt, today))}` : `Added in ${formatMonth(day)}`;
};
