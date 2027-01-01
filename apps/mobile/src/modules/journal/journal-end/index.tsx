import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { MascotBadge } from '@/components/mascot-badge';
import { JOURNAL_END_STYLES } from './journal-end.constants';
import { useJournalEnd } from './use-journal-end';

export const JournalEnd = () => {
  const { note } = useJournalEnd();

  return (
    <View style={JOURNAL_END_STYLES.box}>
      <MascotBadge />
      <AppText variant="quote" style={JOURNAL_END_STYLES.title}>
        This is where it starts
      </AppText>
      <AppText variant="note" color="muted" style={JOURNAL_END_STYLES.note}>
        {note}
      </AppText>
    </View>
  );
};
