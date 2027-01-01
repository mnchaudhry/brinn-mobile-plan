import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { IconCircle } from '@/components/icon-circle';
import { Switch } from '@/components/switch';
import { useLockRow } from './use-lock-row';

export const LockRow = () => {
  const { styles, title, isOn, toggle } = useLockRow();

  return (
    <View style={styles.row}>
      <IconCircle icon="padlock" />
      <View style={styles.words}>
        <AppText variant="label">{title}</AppText>
        <AppText variant="note" color="muted">
          Ask every time you open Brinn
        </AppText>
      </View>
      <Switch label={title} isOn={isOn} onToggle={toggle} />
    </View>
  );
};
