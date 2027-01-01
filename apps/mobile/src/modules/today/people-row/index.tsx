import { ScrollView } from 'react-native';
import { SectionHeading } from '@/components/section-heading';
import { PersonCard } from './person-card';
import { PEOPLE_ROW_STYLES } from './people-row.constants';
import { usePeopleRow } from './use-people-row';

export const PeopleRow = () => {
  const { cards } = usePeopleRow();

  return (
    <>
      <SectionHeading title="Your people" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={PEOPLE_ROW_STYLES.scroll} contentContainerStyle={PEOPLE_ROW_STYLES.row}>
        {cards.map(({ person, touch }) => (
          <PersonCard key={person.id} person={person} touch={touch} />
        ))}
      </ScrollView>
    </>
  );
};
