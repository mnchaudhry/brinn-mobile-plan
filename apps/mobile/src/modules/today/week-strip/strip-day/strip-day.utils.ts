import { type Entry } from '@brinn/domain/entities/entities.types';
import { daysBetween, formatLongDay, formatShortWeekday, formatDayMonth } from '@brinn/domain/rules/dates';
import { getDayMark, getEntryPhoto } from '@brinn/domain/rules/entries/index';
import { getBirthdaysOn, getPlansOn, isTentative } from '@brinn/domain/rules/plans/index';
import { uncapitalise } from '@brinn/domain/rules/times/index';
import { SELECTABLE_DAYS } from '../week-strip.constants';
import { type StripDayInput, type StripDayKind } from '../week-strip.types';

const describeEntry = (entry: Entry) => {
  if (entry.locked) return 'locked';
  const mark = getDayMark(entry);
  return [mark ? `a ${mark} day` : 'written', getEntryPhoto(entry) ? 'with a photo' : ''].filter(Boolean).join(', ');
};

export const describeStripDay = ({ date, today, entry, plans, people }: StripDayInput): { kind: StripDayKind; label: string } => {
  const ahead = daysBetween(today, date);
  const planned = getPlansOn(plans, date);
  const birthday = getBirthdaysOn({ people, date })[0];
  const shortDay = `${formatShortWeekday(date)} ${formatDayMonth(date)}`;
  if (entry) return { kind: 'free', label: `${formatLongDay(date)}, ${describeEntry(entry)}. Opens in Journal` };
  if (ahead < 0) return { kind: 'free', label: `${formatLongDay(date)}, nothing written. Opens the day` };
  const isOnlyMaybe = planned.length > 0 && planned.every(isTentative);
  const plannedKind = isOnlyMaybe ? 'maybe' : 'planned';
  const openKind = planned.length > 0 ? plannedKind : 'free';
  const kind = birthday ? 'birthday' : openKind;
  if (ahead === 0) return { kind: kind === 'free' ? 'planned' : kind, label: `${shortDay}, today` };
  if (ahead > SELECTABLE_DAYS) return { kind, label: `${formatLongDay(date)}, still ahead. Opens the day` };
  const details = { birthday: birthday ? `, ${birthday.name}’s birthday` : '', planned: ', something planned', maybe: `, ${uncapitalise(planned[0]?.title ?? '')}`, free: '' };
  return { kind, label: `${shortDay}${details[kind]}` };
};
