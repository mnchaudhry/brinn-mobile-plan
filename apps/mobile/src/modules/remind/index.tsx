import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { BackHeader } from '@/components/back-header';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { StepProgress } from '@/components/step-progress';
import { ReminderSection } from './reminder-section';
import { TimeSheet } from './time-sheet';
import { useRemind } from './use-remind';

interface Props {
  isInSettings?: boolean;
}

export const RemindScreen = ({ isInSettings = false }: Props) => {
  const { styles, times, editing, hint, pick, edit, closeSheet, setCustom, save } = useRemind({ isInSettings });

  return (
    <Screen
      hasBottomInset
      contentContainerStyle={styles.content}
      header={
        isInSettings ? (
          <BackHeader />
        ) : (
          <View style={styles.bars}>
            <StepProgress step={6} of={6} />
          </View>
        )
      }
      footer={
        <>
          <Button title={isInSettings ? 'Save' : 'Sounds good'} onPress={save} />
          <AppText variant="small" color="muted" style={styles.hint}>
            {hint}
          </AppText>
        </>
      }
    >
      <AppText variant="title" isHeading>
        When should I remind you?
      </AppText>
      <View style={styles.sections}>
        <ReminderSection slot="morning" at={times.morning} onPick={pick} onOther={edit} />
        <ReminderSection slot="evening" at={times.evening} onPick={pick} onOther={edit} />
      </View>
      {editing ? <TimeSheet slot={editing} at={times[editing]} onClose={closeSheet} onSet={setCustom} /> : null}
    </Screen>
  );
};
