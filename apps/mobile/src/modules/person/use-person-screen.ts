import { useLocalSearchParams, useRouter } from 'expo-router';
import { type GiftIdea } from '@brinn/domain/entities/entities.types';
import { getEntriesWith, getGiftEntry } from '@brinn/domain/rules/people/index';
import { useEntries } from '@/hooks/use-entries';
import { usePeople } from '@/hooks/use-people';
import { useStyles } from '@/theme/use-styles';
import { LATELY_COUNT } from './person.constants';
import { createPersonStyles } from './person.styles';

export const usePersonScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { styles } = useStyles(createPersonStyles);
  const person = usePeople().find((item) => item.id === id);
  const entries = getEntriesWith(id ?? '', useEntries());

  const openDay = (date: string) => router.push(`/day/${date}`);

  const getGiftPress = (gift: GiftIdea) => {
    const entry = getGiftEntry(gift, entries);
    return entry ? () => openDay(entry.date) : undefined;
  };

  return { styles, person, lately: entries.slice(0, LATELY_COUNT), openDay, getGiftPress, edit: () => router.push(`/person/new?id=${id}`) };
};
