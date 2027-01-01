import { View } from 'react-native';
import { type Task } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PersonBadge } from '@/components/person-badge';
import { useTaskCard } from './use-task-card';

interface Props {
  task: Task;
}

export const TaskCard = ({ task }: Props) => {
  const { styles, due, personName } = useTaskCard({ task });

  return (
    <View style={styles.card}>
      {personName ? <PersonBadge name={personName} size={46} /> : null}
      <AppText variant="title" isHeading style={personName && styles.title}>
        {task.title}
      </AppText>
      <AppText style={styles.due}>{due}</AppText>
    </View>
  );
};
