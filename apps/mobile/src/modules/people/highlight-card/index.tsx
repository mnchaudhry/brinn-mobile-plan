import { View } from 'react-native';
import { type Person } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PersonBadge } from '@/components/person-badge';
import { PressableScale } from '@/components/pressable-scale';
import { useHighlightCard } from './use-highlight-card';

interface Props {
  kind: 'birthday' | 'quiet';
  person: Person;
  title: string;
  note: string;
}

export const HighlightCard = ({ kind, person, title, note }: Props) => {
  const { styles, open } = useHighlightCard({ id: person.id });

  return (
    <PressableScale label={`${title}. ${note}`} onPress={open} style={[styles.card, styles[kind]]}>
      <PersonBadge name={person.name} size={46} />
      <View style={styles.words}>
        <AppText variant="quote" style={styles.title}>
          {title}
        </AppText>
        <AppText variant="note" style={styles.note}>
          {note}
        </AppText>
      </View>
    </PressableScale>
  );
};
