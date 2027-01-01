import { View } from 'react-native';
import { type Reminder } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { IconButton } from '@/components/icon-button';
import { TextField } from '@/components/text-field';
import { useReminderDetail } from './use-reminder-detail';

interface Props {
  reminder: Reminder;
  onChange: (changes: Partial<Reminder>) => void;
}

export const ReminderDetail = ({ reminder, onChange }: Props) => {
  const { styles, text, isTime, fieldLabel, setLabel, earlier, later } = useReminderDetail({ reminder, onChange });

  return (
    <View style={styles.box}>
      {isTime ? (
        <>
          <AppText variant="body" style={styles.text}>
            {text}
          </AppText>
          <IconButton icon="back" iconSize={18} size={36} isBordered={false} label="Fifteen minutes earlier" onPress={earlier} />
          <IconButton icon="chevron" iconSize={18} size={36} isBordered={false} label="Fifteen minutes later" onPress={later} />
        </>
      ) : (
        <TextField key={reminder.kind} isBare label={fieldLabel} value={reminder.label} onChangeText={setLabel} autoFocus={text.endsWith(' ')} style={styles.field} />
      )}
    </View>
  );
};
