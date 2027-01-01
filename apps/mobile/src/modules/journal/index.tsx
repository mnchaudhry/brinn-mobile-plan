import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';
import { ScreenHeader } from '@/components/screen-header';
import { JournalEnd } from './journal-end';
import { JOURNAL_STYLES } from './journal.constants';
import { Memory } from './memory';
import { MonthCalendar } from './month-calendar';
import { useJournal } from './use-journal';

export const JournalScreen = () => {
  const { memories, write } = useJournal();

  return (
    <Screen
      contentContainerStyle={JOURNAL_STYLES.content}
      header={
        <View style={JOURNAL_STYLES.header}>
          <ScreenHeader title="Journal" />
        </View>
      }
    >
      <MonthCalendar />
      <AppText variant="section" isHeading style={JOURNAL_STYLES.memories}>
        Your memories
      </AppText>
      {memories.length > 0 ? memories.map((entry, index) => <Memory key={entry.id} entry={entry} isLast={index === memories.length - 1} />) : <EmptyState text="Nothing written yet." action="Write something" onAction={write} />}
      {memories.length > 0 ? <JournalEnd /> : null}
    </Screen>
  );
};
