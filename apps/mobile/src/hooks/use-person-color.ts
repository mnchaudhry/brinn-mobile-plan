import { type ColorName } from '@brinn/tokens/colors.types';
import { usePeople } from './use-people';

const PERSON_COLORS: readonly ColorName[] = ['wash2', 'pink', 'peach', 'teal', 'soft2', 'yellow', 'violet'];

export const usePersonColor = () => {
  const people = usePeople();

  const getPersonColor = (id: string): ColorName => {
    const index = people.findIndex((person) => person.id === id);
    return PERSON_COLORS[Math.max(0, index) % PERSON_COLORS.length] ?? 'soft2';
  };

  return { getPersonColor };
};
