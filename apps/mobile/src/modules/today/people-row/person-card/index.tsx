import { View } from 'react-native';
import { type Person } from '@brinn/domain/entities/entities.types';
import { type PersonTouch } from '@brinn/domain/rules/people/people.types';
import { AppText } from '@/components/app-text';
import { PersonBadge } from '@/components/person-badge';
import { PressableScale } from '@/components/pressable-scale';
import { usePersonCard } from './use-person-card';

interface Props {
  person: Person;
  touch: PersonTouch;
}

export const PersonCard = ({ person, touch }: Props) => {
  const { styles, cardStyle, line, action, openPerson, act } = usePersonCard({ person, touch });

  return (
    <View style={cardStyle}>
      <PressableScale label={`${person.name}. ${touch.note}. ${line}`} onPress={openPerson} style={styles.words}>
        <View style={styles.top}>
          <PersonBadge name={person.name} size={34} />
          <View style={styles.names}>
            <AppText numberOfLines={1} style={styles.name}>
              {person.name}
            </AppText>
            <AppText variant="tiny" numberOfLines={1} maxFontSizeMultiplier={1.1}>
              {touch.note}
            </AppText>
          </View>
        </View>
        <AppText variant="cardTitle" numberOfLines={2} style={styles.line}>
          {line}
        </AppText>
      </PressableScale>
      <PressableScale label={`${action}, ${person.name}`} onPress={act} hitSlop={5} style={styles.action}>
        <AppText variant="buttonSmall" style={styles.actionText}>
          {action}
        </AppText>
      </PressableScale>
    </View>
  );
};
