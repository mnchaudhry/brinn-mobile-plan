import { View } from 'react-native';
import { formatMinutes } from '@brinn/domain/rules/times/index';
import { AppText } from '@/components/app-text';
import { ChipRow } from '@/components/chip-row';
import { Icon } from '@/components/icon';
import { useStyles } from '@/theme/use-styles';
import { REMINDER_SLOTS } from '../remind.constants';
import { createRemindStyles } from '../remind.styles';
import { type ReminderSlot } from '../remind.types';

interface Props {
  slot: ReminderSlot;
  at: number | null;
  onPick: (slot: ReminderSlot, at: number) => void;
  onOther: (slot: ReminderSlot) => void;
}

export const ReminderSection = ({ slot, at, onPick, onOther }: Props) => {
  const { styles } = useStyles(createRemindStyles);
  const { title, note, icon, presets } = REMINDER_SLOTS[slot];
  const isCustom = at !== null && !presets.includes(at);
  const options = [...presets.map((value) => ({ value: String(value), title: formatMinutes(value) })), { value: 'other', title: isCustom ? formatMinutes(at) : 'Other' }];

  return (
    <View style={styles.section}>
      <View style={styles.heading}>
        <Icon name={icon} size={24} color="muted" />
        <View>
          <AppText variant="section" isHeading style={styles.title}>
            {title}
          </AppText>
          <AppText variant="note" color="muted">
            {note}
          </AppText>
        </View>
      </View>
      <ChipRow label={title} options={options} value={isCustom ? 'other' : String(at)} onChange={(value) => (value === 'other' ? onOther(slot) : onPick(slot, Number(value)))} />
    </View>
  );
};
