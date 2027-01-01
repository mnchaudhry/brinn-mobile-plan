import { View } from 'react-native';
import { type Person } from '@brinn/domain/entities/entities.types';
import { getAboutLead } from '@brinn/domain/rules/people/index';
import { AppText } from '@/components/app-text';
import { PersonBadge } from '@/components/person-badge';
import { useStyles } from '@/theme/use-styles';
import { createBirthdayCardStyles } from './birthday-card.styles';

interface Props {
  person: Person;
}

export const BirthdayCard = ({ person }: Props) => {
  const { styles } = useStyles(createBirthdayCardStyles);
  const about = getAboutLead(person);

  return (
    <View style={styles.card}>
      <PersonBadge name={person.name} size={46} />
      <AppText variant="title" isHeading style={styles.title}>
        {person.name}’s birthday
      </AppText>
      {about ? <AppText style={styles.about}>{about}</AppText> : null}
    </View>
  );
};
