import { useEffect, useRef } from 'react';
import { type ScrollView, useWindowDimensions } from 'react-native';
import { getStripDays } from '@brinn/domain/rules/days/index';
import { getFirstDay } from '@brinn/domain/rules/entries/index';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';
import { useEntries } from '@/hooks/use-entries';
import { useSettings } from '@/hooks/use-settings';
import { useToday } from '@/hooks/use-today';
import { DAY_GAP, DAY_WIDTH, DAYS_AHEAD } from './week-strip.constants';

export const useWeekStrip = ({ selected }: { selected: string }) => {
  const scrollRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const { today } = useToday();
  const entries = useEntries();
  const { settings } = useSettings();
  const days = getStripDays({ today, firstDay: getFirstDay(entries, settings.onboardedAt, today), daysAhead: DAYS_AHEAD });
  const index = days.indexOf(selected);
  const offset = Math.max(0, PAGE_PADDING + index * (DAY_WIDTH + DAY_GAP) - (width - DAY_WIDTH) / 2);

  useEffect(() => {
    scrollRef.current?.scrollTo({ x: offset, animated: true });
  }, [offset]);

  return { scrollRef, days, startOffset: { x: offset, y: 0 } };
};
