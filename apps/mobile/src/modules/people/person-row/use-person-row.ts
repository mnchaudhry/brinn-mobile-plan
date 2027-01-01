import { useRouter } from 'expo-router';
import { type Person } from '@brinn/domain/entities/entities.types';
import { getPersonNote, isUntold } from '@brinn/domain/rules/people/index';
import { useEntries } from '@/hooks/use-entries';
import { usePersonColor } from '@/hooks/use-person-color';
import { usePlans } from '@/hooks/use-plans';
import { useToday } from '@/hooks/use-today';

const UNTOLD_COLOR = 'soft2';

export const usePersonRow = ({ person }: { person: Person }) => {
  const router = useRouter();
  const entries = useEntries();
  const plans = usePlans();
  const { today } = useToday();
  const { getPersonColor } = usePersonColor();

  const open = () => router.push(isUntold(person) ? `/person/new?id=${person.id}` : `/person/${person.id}`);

  return { color: isUntold(person) ? UNTOLD_COLOR : getPersonColor(person.id), note: getPersonNote({ person, entries, plans, today }), open };
};
