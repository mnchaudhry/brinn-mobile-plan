import { View } from 'react-native';
import { type AgendaItem } from '@brinn/domain/rules/plans/plans.types';
import { SectionHeading } from '@/components/section-heading';
import { DAY_TIMELINE_STYLES } from './day-timeline.constants';
import { TimelineRow } from './timeline-row';

interface Props {
  items: readonly AgendaItem[];
}

export const DayTimeline = ({ items }: Props) => (
  <>
    <SectionHeading title="The day" />
    <View style={DAY_TIMELINE_STYLES.rows}>
      {items.map((item, index) => (
        <TimelineRow key={item.id} item={item} isLast={index === items.length - 1} />
      ))}
    </View>
  </>
);
