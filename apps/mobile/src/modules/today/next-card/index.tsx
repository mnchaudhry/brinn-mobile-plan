import { View } from 'react-native';
import { type Plan } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PersonBadge } from '@/components/person-badge';
import { PressableScale } from '@/components/pressable-scale';
import { useNextCard } from './use-next-card';

interface Props {
  plan: Plan;
}

export const NextCard = ({ plan }: Props) => {
  const { styles, heading, note, personName, canOpen, open } = useNextCard({ plan });

  return (
    <PressableScale label={`${heading}. ${plan.title}. ${note}`} disabled={!canOpen} onPress={open} style={styles.card}>
      <View style={styles.words}>
        <AppText variant="note">{heading}</AppText>
        <AppText style={styles.title}>{plan.title}</AppText>
        {note ? <AppText style={styles.note}>{note}</AppText> : null}
      </View>
      {personName ? <PersonBadge name={personName} size={42} /> : null}
    </PressableScale>
  );
};
