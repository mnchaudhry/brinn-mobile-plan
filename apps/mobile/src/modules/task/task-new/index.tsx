import { BackHeader } from '@/components/back-header';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { TaskOptions } from '../task-options';
import { TASK_NEW_STYLES } from './task-new.constants';
import { useTaskNew } from './use-task-new';

export const TaskNew = () => {
  const { draft, title, setTitle, canSave, save } = useTaskNew();

  return (
    <Screen header={<BackHeader title="New task" />}>
      <TextField label="What do you need to do?" placeholder="What do you need to do?" autoFocus value={title} onChangeText={setTitle} />
      <TaskOptions draft={draft} />
      <Button title="Save" onPress={save} isDisabled={!canSave} style={TASK_NEW_STYLES.save} />
    </Screen>
  );
};
