import { View } from 'react-native';
import { BackHeader } from '@/components/back-header';
import { IconCircle } from '@/components/icon-circle';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { AccountRow } from './account-row';
import { DevMenu } from './dev-menu';
import { EditAccountSheet } from './edit-account-sheet';
import { SETTINGS_STYLES } from './settings.constants';
import { useSettingsScreen } from './use-settings-screen';

export const SettingsScreen = () => {
  const { styles, values, openAppearance, openReminders, openPrivacy, editing, devMenu } = useSettingsScreen();

  return (
    <Screen hasBottomInset contentContainerStyle={SETTINGS_STYLES.content} header={<BackHeader title="Settings" onTitleLongPress={devMenu.open} />}>
      <AccountRow onEdit={editing.open} />
      <View style={styles.rows}>
        <ListRow title="Appearance" value={values.look} minHeight={57} leading={<IconCircle icon="appearance" />} onPress={openAppearance} />
        <ListRow title="Daily reminder" value={values.reminders} minHeight={57} leading={<IconCircle icon="clock" />} onPress={openReminders} />
        <ListRow title="Notifications" value={values.notifications} minHeight={57} leading={<IconCircle icon="bell" />} onPress={openReminders} />
        <ListRow title="Privacy and data" minHeight={57} leading={<IconCircle icon="padlock" />} onPress={openPrivacy} />
      </View>
      {editing.isOpen ? <EditAccountSheet onClose={editing.close} /> : null}
      {devMenu.isOpen ? <DevMenu onClose={devMenu.close} /> : null}
    </Screen>
  );
};
