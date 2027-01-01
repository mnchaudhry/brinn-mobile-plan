import { type Person } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PersonBadge } from '@/components/person-badge';
import { PressableScale } from '@/components/pressable-scale';
import { PERSON_CIRCLE_STYLES } from './person-circle.constants';
import { usePersonCircle } from './use-person-circle';

interface Props {
  person: Person;
}

export const PersonCircle = ({ person }: Props) => {
  const { color, open } = usePersonCircle({ id: person.id });

  return (
    <PressableScale label={person.name} onPress={open} style={PERSON_CIRCLE_STYLES.person}>
      <PersonBadge name={person.name} size={52} color={color} />
      <AppText variant="buttonSmall" numberOfLines={1} style={PERSON_CIRCLE_STYLES.name}>
        {person.name}
      </AppText>
    </PressableScale>
  );
};
