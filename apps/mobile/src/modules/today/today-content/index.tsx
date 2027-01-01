import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { CheckRow } from '@/components/check-row';
import { EmptyState } from '@/components/empty-state';
import { PressableScale } from '@/components/pressable-scale';
import { SectionHeading } from '@/components/section-heading';
import { NextCard } from '../next-card';
import { PeopleRow } from '../people-row';
import { TODAY_CONTENT_STYLES } from './today-content.constants';
import { useTodayContent } from './use-today-content';

export const TodayContent = () => {
  const { styles, written, plan, tasks, hasPeople, isEmpty, openPage, toggle, startWriting } = useTodayContent();

  return (
    <>
      {written ? (
        <PressableScale label={`Written today. ${written}`} onPress={openPage} style={styles.written}>
          <AppText variant="small" color="muted">
            Written today
          </AppText>
          <AppText variant="buttonBold">{written}</AppText>
        </PressableScale>
      ) : null}
      {plan ? <NextCard plan={plan} /> : null}
      {tasks.length > 0 ? (
        <>
          <SectionHeading title="To do today" />
          <View style={TODAY_CONTENT_STYLES.rows}>
            {tasks.map(({ id, title, note, isDone }, index) => (
              <CheckRow key={id} title={title} note={note} isDone={isDone} onToggle={() => toggle(id, isDone)} isLast={index === tasks.length - 1} />
            ))}
          </View>
        </>
      ) : null}
      {hasPeople ? <PeopleRow /> : null}
      {isEmpty ? <EmptyState text="Nothing for today yet." action="Add something" onAction={startWriting} /> : null}
    </>
  );
};
