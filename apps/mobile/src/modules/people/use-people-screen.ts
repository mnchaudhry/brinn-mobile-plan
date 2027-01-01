import { useState } from 'react';
import { addPerson } from '@brinn/domain/actions/people';
import { formatBirthdayTitle, formatQuiet, getLongestQuiet, getNextBirthday, getNextBirthdayPerson } from '@brinn/domain/rules/people/index';
import { countOf } from '@brinn/domain/rules/times/index';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useEntries } from '@/hooks/use-entries';
import { usePeople } from '@/hooks/use-people';
import { usePlans } from '@/hooks/use-plans';
import { useToday } from '@/hooks/use-today';
import { smile } from '@/lib/gaze';
import { type PeopleFilter } from './people.types';

export const usePeopleScreen = () => {
  const people = usePeople();
  const entries = useEntries();
  const plans = usePlans();
  const { today } = useToday();
  const deps = useActionDeps();
  const birthday = getNextBirthdayPerson(people, today);
  const quiet = getLongestQuiet(people, { entries, plans, today });
  const [filter, setFilter] = useState<PeopleFilter>('all');

  const getBirthdayCard = () => {
    if (!birthday?.person.birthday) return null;
    const { person, days } = birthday;
    const count = person.giftIdeas.length;
    return { person, title: formatBirthdayTitle(person, days, getNextBirthday(birthday.person.birthday, today)), note: count > 0 ? `${countOf(count, 'gift idea')} saved` : 'No gift ideas yet' };
  };

  const add = async (name: string) => {
    const result = await addPerson({ name }, deps);
    if (!result.ok) return;
    setFilter('all');
    smile();
  };

  return {
    birthdayCard: getBirthdayCard(),
    quietCard: quiet ? { person: quiet.person, title: `It’s been a while since ${quiet.person.name}`, note: formatQuiet(quiet.weeks) } : null,
    people: people.filter(({ group }) => filter === 'all' || group === filter),
    filter,
    setFilter,
    add: (name: string) => void add(name),
  };
};
