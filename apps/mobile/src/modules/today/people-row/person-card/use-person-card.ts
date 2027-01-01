import { useRouter } from 'expo-router';
import { type Person } from '@brinn/domain/entities/entities.types';
import { getAboutLead, getRelationName } from '@brinn/domain/rules/people/index';
import { type PersonTouch } from '@brinn/domain/rules/people/people.types';
import { useMessage } from '@/hooks/use-message';
import { usePersonColor } from '@/hooks/use-person-color';
import { useStyles } from '@/theme/use-styles';
import { TOUCH_ACTIONS } from '../people-row.constants';
import { createPersonCardStyles } from './person-card.styles';

export const usePersonCard = ({ person, touch }: { person: Person; touch: PersonTouch }) => {
  const router = useRouter();
  const { styles, colors } = useStyles(createPersonCardStyles);
  const { getPersonColor } = usePersonColor();
  const { message } = useMessage();

  const openPerson = () => router.push(`/person/${person.id}`);

  const act = () => {
    if (touch.kind === 'meeting' && person.phone) message(person.phone);
    else openPerson();
  };

  return {
    styles,
    cardStyle: [styles.card, { backgroundColor: colors[getPersonColor(person.id)] }],
    line: person.highlight || getAboutLead(person) || getRelationName(person),
    action: TOUCH_ACTIONS[touch.kind],
    openPerson,
    act,
  };
};
