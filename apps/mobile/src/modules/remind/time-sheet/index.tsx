import { View } from 'react-native';
import { formatMinutes } from '@brinn/domain/rules/times/index';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { PressableScale } from '@/components/pressable-scale';
import { SheetHeader } from '@/components/sheet-header';
import { type ReminderSlot } from '../remind.types';
import { TimeDial } from '../time-dial';
import { useTimeSheet } from './use-time-sheet';

interface Props {
  slot: ReminderSlot;
  at: number | null;
  onClose: () => void;
  onSet: (slot: ReminderSlot, at: number) => void;
}

export const TimeSheet = ({ slot, at, onClose, onSet }: Props) => {
  const { styles, title, draft, period, fullTime, setDraft, makeEarlier, makeLater, save } = useTimeSheet({ slot, at, onSet });

  return (
    <BottomSheet label="Choose a time" isOpen onClose={onClose}>
      <SheetHeader isPlain title={title} onClose={onClose} />
      <TimeDial slot={slot} at={draft} onChange={setDraft} />
      <View style={styles.row}>
        <PressableScale label="5 minutes earlier" onPress={makeEarlier} style={styles.nudge}>
          <AppText variant="buttonSmall">−5</AppText>
        </PressableScale>
        <AppText accessibilityLiveRegion="polite" accessibilityLabel={fullTime} style={styles.time}>
          {formatMinutes(draft)}
          <AppText style={styles.period}> {period}</AppText>
        </AppText>
        <PressableScale label="5 minutes later" onPress={makeLater} style={styles.nudge}>
          <AppText variant="buttonSmall">+5</AppText>
        </PressableScale>
      </View>
      <Button title={`Set ${fullTime}`} onPress={save} style={styles.save} />
    </BottomSheet>
  );
};
