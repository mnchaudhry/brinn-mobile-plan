import { type Achievement, type Person } from '@brinn/domain/entities/entities.types';
import { formatDayMonth } from '@brinn/domain/rules/dates';
import { formatBirthdayTitle, getNextBirthday, getNextBirthdayPerson } from '@brinn/domain/rules/people/index';
import { ROLL_KEY } from './achievements.constants';

const getBirthdayProgress = (people: readonly Person[], today: string) => {
  const next = getNextBirthdayPerson(people, today);
  if (!next?.person.birthday) return 'Not yet';
  return formatBirthdayTitle(next.person, next.days, getNextBirthday(next.person.birthday, today)).replace('’s birthday is', '’s is');
};

export const formatProgress = ({ key, earnedAt, progress }: Achievement, people: readonly Person[], today: string) => {
  if (earnedAt) return formatDayMonth(earnedAt);
  if (!progress) return getBirthdayProgress(people, today);
  if (progress.of === 1) return 'Not yet';
  return `${progress.now} of ${progress.of}${key === ROLL_KEY ? ' days' : ''}`;
};
