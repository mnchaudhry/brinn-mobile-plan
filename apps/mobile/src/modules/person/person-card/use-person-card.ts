import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { type Person } from '@brinn/domain/entities/entities.types';
import { formatBirthday, getRelationName } from '@brinn/domain/rules/people/index';
import { useMessage } from '@/hooks/use-message';
import { usePersonColor } from '@/hooks/use-person-color';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { createPersonCardStyles } from './person-card.styles';

export const usePersonCard = ({ person }: { person: Person }) => {
  const { styles, colors } = useStyles(createPersonCardStyles);
  const { today } = useToday();
  const { getPersonColor } = usePersonColor();
  const { message, call } = useMessage();
  const { phone, birthday } = person;
  const [isCalling, setIsCalling] = useState(false);

  const startCall = async (number: string) => {
    setIsCalling(true);
    const hasOpened = await call(number);
    if (!hasOpened) setIsCalling(false);
  };

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setIsCalling(false);
    });
    return () => subscription.remove();
  }, []);

  return {
    styles,
    background: { backgroundColor: colors[getPersonColor(person.id)] },
    note: birthday ? formatBirthday(birthday, today) : getRelationName(person),
    callText: isCalling ? 'Calling…' : 'Call',
    actions: phone ? { message: () => void message(phone), call: () => void startCall(phone) } : null,
  };
};
