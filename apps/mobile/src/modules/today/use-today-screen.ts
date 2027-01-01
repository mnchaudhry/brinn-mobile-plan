import { useState } from 'react';
import { daysBetween, formatDayMonth, formatLongDay, formatRelativeDay } from '@brinn/domain/rules/dates';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { createTodayStyles } from './today.styles';

export const useTodayScreen = () => {
  const { styles } = useStyles(createTodayStyles);
  const { today } = useToday();
  const [picked, setPicked] = useState<string | null>(null);
  const selected = picked ?? today;
  const isNear = daysBetween(today, selected) < 2;

  return {
    styles,
    today,
    selected,
    title: formatRelativeDay(selected, today),
    date: isNear ? formatLongDay(selected) : formatDayMonth(selected),
    select: setPicked,
    showToday: () => setPicked(null),
  };
};
