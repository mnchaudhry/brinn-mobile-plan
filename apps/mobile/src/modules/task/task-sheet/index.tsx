import { View } from 'react-native';
import { type Task } from '@brinn/domain/entities/entities.types';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SheetHeader } from '@/components/sheet-header';
import { TextLink } from '@/components/text-link';
import { TaskOptions } from '../task-options';
import { TASK_SHEET_STYLES } from './task-sheet.constants';
import { useTaskSheet } from './use-task-sheet';

interface Props {
  task: Task;
  onClose: () => void;
}

export const TaskSheet = ({ task, onClose }: Props) => {
  const { draft, canSave, save, removeReminder } = useTaskSheet({ task, onClose });

  return (
    <BottomSheet label="Change this task" isOpen onClose={onClose}>
      <SheetHeader title="Change this" onClose={onClose} />
      <TaskOptions draft={draft} />
      <Button title="Save" onPress={save} isDisabled={!canSave} style={TASK_SHEET_STYLES.save} />
      <View style={TASK_SHEET_STYLES.link}>
        <TextLink title="No reminder" isUnderlined onPress={removeReminder} />
      </View>
    </BottomSheet>
  );
};
