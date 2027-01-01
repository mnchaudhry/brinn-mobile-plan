import { ScrollView } from 'react-native';
import { StripDay } from './strip-day';
import { useWeekStrip } from './use-week-strip';
import { WEEK_STRIP_STYLES } from './week-strip.constants';

interface Props {
  selected: string;
  onSelect: (date: string) => void;
}

export const WeekStrip = ({ selected, onSelect }: Props) => {
  const { scrollRef, days, startOffset } = useWeekStrip({ selected });

  return (
    <ScrollView ref={scrollRef} horizontal showsHorizontalScrollIndicator={false} contentOffset={startOffset} style={WEEK_STRIP_STYLES.strip} contentContainerStyle={WEEK_STRIP_STYLES.row}>
      {days.map((date) => (
        <StripDay key={date} date={date} isSelected={date === selected} onSelect={onSelect} />
      ))}
    </ScrollView>
  );
};
