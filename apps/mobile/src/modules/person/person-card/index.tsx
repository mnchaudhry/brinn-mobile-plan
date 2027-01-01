import { View } from 'react-native';
import { type Person } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { PersonBadge } from '@/components/person-badge';
import { PressableScale } from '@/components/pressable-scale';
import { usePersonCard } from './use-person-card';

interface Props {
  person: Person;
}

export const PersonCard = ({ person }: Props) => {
  const { styles, background, note, callText, actions } = usePersonCard({ person });

  return (
    <View style={[styles.card, background]}>
      <PersonBadge name={person.name} size={46} />
      <AppText variant="title" isHeading style={styles.name}>
        {person.name}
      </AppText>
      <AppText style={styles.note}>{note}</AppText>
      {actions ? (
        <View style={styles.actions}>
          <PressableScale label={`Message ${person.name}`} onPress={actions.message} style={styles.action}>
            <Icon name="message" size={20} />
            <AppText variant="button">Message</AppText>
          </PressableScale>
          <PressableScale label={`Call ${person.name}`} onPress={actions.call} style={styles.action}>
            <Icon name="phone" size={20} />
            <AppText variant="button" accessibilityLiveRegion="polite">
              {callText}
            </AppText>
          </PressableScale>
        </View>
      ) : null}
    </View>
  );
};
