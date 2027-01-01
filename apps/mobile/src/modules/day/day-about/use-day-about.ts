import { useRouter } from 'expo-router';
import { type Entry } from '@brinn/domain/entities/entities.types';
import { getShortFact } from '@brinn/domain/rules/people/index';
import { usePeople } from '@/hooks/use-people';
import { usePersonColor } from '@/hooks/use-person-color';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { createDayAboutStyles } from './day-about.styles';

export const useDayAbout = ({ entry }: { entry: Entry }) => {
  const router = useRouter();
  const { styles } = useStyles(createDayAboutStyles);
  const { today } = useToday();
  const { getPersonColor } = usePersonColor();
  const people = usePeople()
    .filter(({ id }) => entry.personIds.includes(id))
    .sort((a, b) => entry.personIds.indexOf(a.id) - entry.personIds.indexOf(b.id))
    .map((person) => ({ id: person.id, name: person.name, note: getShortFact(person, today), color: getPersonColor(person.id) }));

  return { styles, people, isEmpty: people.length === 0 && entry.moods.length === 0, openPerson: (id: string) => router.push(`/person/${id}`) };
};
