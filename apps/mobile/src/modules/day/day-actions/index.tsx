import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { IconButton } from '@/components/icon-button';
import { PressableScale } from '@/components/pressable-scale';
import { DayMenu } from './day-menu';
import { useDayActions } from './use-day-actions';

interface Props {
  date: string;
  isLocked: boolean;
  isHidden: boolean;
  isEditing: boolean;
  canSave: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  onLock: () => void;
  onDelete: () => void;
}

export const DayActions = ({ date, isLocked, isHidden, isEditing, canSave, onEdit, onCancel, onSave, onLock, onDelete }: Props) => {
  const { styles, isOpen, openMenu, closeMenu, addMore, choose } = useDayActions({ date });

  return isEditing ? (
    <View style={styles.row}>
      <PressableScale label="Cancel" onPress={onCancel} hitSlop={2} style={styles.cancel}>
        <AppText variant="buttonSmall">Cancel</AppText>
      </PressableScale>
      <Button title="Save" isSmall onPress={onSave} isDisabled={!canSave} style={styles.save} />
    </View>
  ) : (
    <View style={styles.row}>
      <PressableScale label="Add to this day" onPress={addMore} hitSlop={2} style={styles.add}>
        <AppText variant="buttonSmall">Add to this day</AppText>
      </PressableScale>
      {isHidden ? null : <IconButton icon="more" iconSize={20} label="Edit, lock or delete this day" onPress={openMenu} />}
      {isOpen ? <DayMenu isLocked={isLocked} onClose={closeMenu} onEdit={() => choose(onEdit)} onLock={() => choose(onLock)} onDelete={() => choose(onDelete)} /> : null}
    </View>
  );
};
