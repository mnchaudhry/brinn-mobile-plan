import { View } from 'react-native';
import { type Task } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { BackHeader } from '@/components/back-header';
import { Button } from '@/components/button';
import { CheckRow } from '@/components/check-row';
import { IconCircle } from '@/components/icon-circle';
import { ListRow } from '@/components/list-row';
import { PressableScale } from '@/components/pressable-scale';
import { Screen } from '@/components/screen';
import { SectionHeading } from '@/components/section-heading';
import { TaskCard } from '../task-card';
import { TaskSheet } from '../task-sheet';
import { useTaskDetail } from './use-task-detail';

interface Props {
  task: Task;
}

export const TaskDetail = ({ task }: Props) => {
  const { styles, steps, isDone, isEditing, reminderTitle, reminderNote, added, openEdit, closeEdit, toggle, finish, drop, reopen } = useTaskDetail({ task });

  return (
    <Screen
      header={
        <BackHeader>
          <PressableScale label="Edit" onPress={openEdit} style={styles.edit}>
            <AppText variant="buttonSmall">Edit</AppText>
          </PressableScale>
        </BackHeader>
      }
    >
      <TaskCard task={task} />
      {steps.length > 0 ? (
        <>
          <SectionHeading title="Steps" />
          <View style={styles.rows}>
            {steps.map(({ id, title, note, done }, index) => (
              <CheckRow key={id} title={title} note={note} isDone={done} onToggle={() => toggle(id)} isLast={index === steps.length - 1} />
            ))}
          </View>
        </>
      ) : null}
      <SectionHeading title="Good to know" />
      <View style={styles.rows}>
        <ListRow title={reminderTitle} note={reminderNote} leading={<IconCircle icon="bell" />} onPress={openEdit} />
        <ListRow title="Added" note={added} leading={<IconCircle icon="note" />} isLast />
      </View>
      {isDone ? (
        <Button title="Not done yet" variant="secondary" onPress={reopen} style={styles.reopen} />
      ) : (
        <View style={styles.actions}>
          <Button title="It’s done" onPress={finish} style={styles.action} />
          <Button title="Let it go" variant="secondary" onPress={drop} style={styles.action} />
        </View>
      )}
      {isEditing ? <TaskSheet task={task} onClose={closeEdit} /> : null}
    </Screen>
  );
};
