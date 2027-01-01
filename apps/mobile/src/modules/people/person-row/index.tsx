import { type Person } from '@brinn/domain/entities/entities.types';
import { ListRow } from '@/components/list-row';
import { PersonBadge } from '@/components/person-badge';
import { usePersonRow } from './use-person-row';

interface Props {
  person: Person;
}

export const PersonRow = ({ person }: Props) => {
  const { color, note, open } = usePersonRow({ person });

  return <ListRow title={person.name} note={note} minHeight={63} leading={<PersonBadge name={person.name} size={42} color={color} />} onPress={open} />;
};
