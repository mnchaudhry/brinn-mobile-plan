import { Modal, Pressable, View } from 'react-native';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { useDayMenu } from './use-day-menu';

interface Props {
  isLocked: boolean;
  onClose: () => void;
  onEdit: () => void;
  onLock: () => void;
  onDelete: () => void;
}

export const DayMenu = ({ isLocked, onClose, onEdit, onLock, onDelete }: Props) => {
  const { isVisible, styles, menuStyle } = useDayMenu();
  const lockTitle = isLocked ? 'Remove the lock' : 'Lock this page';

  return (
    <Modal visible={isVisible} transparent statusBarTranslucent navigationBarTranslucent animationType="fade" onRequestClose={onClose}>
      <Pressable accessibilityRole="button" accessibilityLabel="Close the menu" onPress={onClose} style={styles.fill} />
      <View style={menuStyle}>
        <PressableScale role="menuitem" label="Edit this page" onPress={onEdit} style={styles.item}>
          <AppText variant="button">Edit this page</AppText>
        </PressableScale>
        <PressableScale role="menuitem" label={lockTitle} onPress={onLock} style={[styles.item, styles.divided]}>
          <AppText variant="button">{lockTitle}</AppText>
        </PressableScale>
        <PressableScale role="menuitem" label="Delete this day" onPress={onDelete} style={[styles.item, styles.divided]}>
          <AppText variant="button" color="danger">
            Delete this day
          </AppText>
        </PressableScale>
      </View>
    </Modal>
  );
};
