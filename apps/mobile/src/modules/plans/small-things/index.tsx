import { View } from 'react-native';
import { CheckRow } from '@/components/check-row';
import { SectionHeading } from '@/components/section-heading';
import { PLANS_STYLES } from '../plans.constants';
import { AddBox } from './add-box';
import { useSmallThings } from './use-small-things';

export const SmallThings = () => {
  const { rows, add, toggle } = useSmallThings();

  return (
    <>
      <SectionHeading title="Small things" />
      <View style={PLANS_STYLES.rows}>
        {rows.map(({ id, title, note, isDone }) => (
          <CheckRow key={id} title={title} note={note} isDone={isDone} onToggle={() => toggle(id, isDone)} isLast />
        ))}
      </View>
      <AddBox onAdd={add} />
    </>
  );
};
