import { View } from 'react-native';
import { type Entry } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { ListRow } from '@/components/list-row';
import { PersonBadge } from '@/components/person-badge';
import { useDayAbout } from './use-day-about';

interface Props {
  entry: Entry;
}

export const DayAbout = ({ entry }: Props) => {
  const { styles, people, isEmpty, openPerson } = useDayAbout({ entry });

  return isEmpty ? null : (
    <View style={styles.card}>
      <AppText variant="cardTitle" isHeading style={styles.title}>
        About this day
      </AppText>
      {entry.moods.length > 0 ? (
        <>
          <AppText variant="label" isHeading style={styles.heading}>
            How you felt
          </AppText>
          <View style={styles.moods}>
            {entry.moods.map((mood) => (
              <View key={mood} style={styles.mood}>
                <AppText variant="buttonSmall">{mood}</AppText>
              </View>
            ))}
          </View>
        </>
      ) : null}
      {people.length > 0 ? (
        <>
          <AppText variant="label" isHeading style={styles.heading}>
            Who was in it
          </AppText>
          <View style={styles.people}>
            {people.map(({ id, name, note, color }, index) => (
              <ListRow key={id} title={name} note={note} leading={<PersonBadge name={name} color={color} />} onPress={() => openPerson(id)} isLast={index === people.length - 1} />
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
};
