import { useState } from 'react';
import { formatMinutesWithPeriod } from '@brinn/domain/rules/times/index';
import { useStyles } from '@/theme/use-styles';
import { DAY_MINUTES, REMINDER_SLOTS } from '../remind.constants';
import { type ReminderSlot } from '../remind.types';
import { createTimeSheetStyles } from './time-sheet.styles';

interface TimeSheetInput {
  slot: ReminderSlot;
  at: number | null;
  onSet: (slot: ReminderSlot, at: number) => void;
}

export const useTimeSheet = ({ slot, at, onSet }: TimeSheetInput) => {
  const { styles } = useStyles(createTimeSheetStyles);
  const { sheetTitle, base, presets } = REMINDER_SLOTS[slot];
  const start = at ?? presets[1] ?? base;
  const [draft, setDraft] = useState(start < base ? start + DAY_MINUTES : start);
  const fullTime = formatMinutesWithPeriod(draft);

  const move = (minutes: number) => setDraft(Math.max(base, Math.min(base + 720, draft + minutes)));

  return {
    styles,
    title: sheetTitle,
    draft,
    period: fullTime.slice(-2),
    fullTime,
    setDraft,
    makeEarlier: () => move(-5),
    makeLater: () => move(5),
    save: () => onSet(slot, draft % DAY_MINUTES),
  };
};
