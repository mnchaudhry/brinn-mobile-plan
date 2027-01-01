import { View } from 'react-native';
import { ChipRow } from '@/components/chip-row';
import { Screen } from '@/components/screen';
import { ScreenHeader } from '@/components/screen-header';
import { SectionHeading } from '@/components/section-heading';
import { AddPerson } from './add-person';
import { HighlightCard } from './highlight-card';
import { PEOPLE_FILTERS, PEOPLE_STYLES } from './people.constants';
import { PersonRow } from './person-row';
import { usePeopleScreen } from './use-people-screen';

export const PeopleScreen = () => {
  const { birthdayCard, quietCard, people, filter, setFilter, add } = usePeopleScreen();

  return (
    <Screen
      contentContainerStyle={PEOPLE_STYLES.content}
      header={
        <View style={PEOPLE_STYLES.header}>
          <ScreenHeader title="People" />
        </View>
      }
    >
      {birthdayCard ? <HighlightCard kind="birthday" {...birthdayCard} /> : null}
      {quietCard ? <HighlightCard kind="quiet" {...quietCard} /> : null}
      <SectionHeading title="Everyone" />
      <View style={PEOPLE_STYLES.filters}>
        <ChipRow label="Show" options={PEOPLE_FILTERS} value={filter} onChange={setFilter} />
      </View>
      <View style={PEOPLE_STYLES.rows}>
        {people.map((person) => (
          <PersonRow key={person.id} person={person} />
        ))}
        <AddPerson onAdd={add} />
      </View>
    </Screen>
  );
};
