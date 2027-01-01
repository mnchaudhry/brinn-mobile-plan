import { View } from 'react-native';
import { type Task } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { StepBars } from '@/components/step-bars';
import { useActiveTask } from './use-active-task';

interface Props {
  task: Task;
}

export const ActiveTask = ({ task }: Props) => {
  const { styles, due, next, label, open } = useActiveTask({ task });

  return (
    <PressableScale label={label} onPress={open} style={styles.card}>
      <View style={styles.top}>
        <AppText variant="note">{due}</AppText>
        <StepBars steps={task.steps} />
      </View>
      <AppText variant="titleSmall" style={styles.title}>
        {task.title}
      </AppText>
      {next ? <AppText style={styles.next}>{next}</AppText> : null}
    </PressableScale>
  );
};
