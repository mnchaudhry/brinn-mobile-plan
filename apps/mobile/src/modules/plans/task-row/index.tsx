import { type Task } from '@brinn/domain/entities/entities.types';
import { IconCircle } from '@/components/icon-circle';
import { ListRow } from '@/components/list-row';
import { PersonBadge } from '@/components/person-badge';
import { useTaskRow } from './use-task-row';

interface Props {
  task: Task;
  isLast: boolean;
  minHeight?: number;
}

export const TaskRow = ({ task, isLast, minHeight }: Props) => {
  const { note, person, color, open } = useTaskRow({ task });

  return (
    <ListRow title={task.title} note={note} minHeight={minHeight} leading={person ? <PersonBadge name={person.name} color={color} /> : <IconCircle icon="group" />} onPress={open} isLast={isLast} />
  );
};
