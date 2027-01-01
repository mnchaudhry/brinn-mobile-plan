import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { BackHeader } from '@/components/back-header';
import { Icon } from '@/components/icon';
import { ListRow } from '@/components/list-row';
import { PressableScale } from '@/components/pressable-scale';
import { Screen } from '@/components/screen';
import { SectionHeading } from '@/components/section-heading';
import { LatelyRow } from './lately-row';
import { PersonCard } from './person-card';
import { PersonMissing } from './person-missing';
import { PERSON_STYLES } from './person.constants';
import { usePersonScreen } from './use-person-screen';

export const PersonScreen = () => {
  const { styles, person, lately, openDay, getGiftPress, edit } = usePersonScreen();

  return person ? (
    <Screen
      scrollKey={person.id}
      contentContainerStyle={PERSON_STYLES.content}
      header={
        <BackHeader>
          <PressableScale label={`Edit ${person.name}`} onPress={edit} style={styles.edit}>
            <AppText variant="buttonSmall">Edit</AppText>
          </PressableScale>
        </BackHeader>
      }
    >
      <PersonCard person={person} />
      {person.giftIdeas.length > 0 ? (
        <>
          <SectionHeading title="Gift ideas" />
          <View style={PERSON_STYLES.rows}>
            {person.giftIdeas.map((gift, index) => (
              <ListRow
                key={gift.id}
                title={gift.title}
                note={gift.note}
                leading={<Icon name="gift" size={24} color="muted" />}
                onPress={getGiftPress(gift)}
                isLast={index === person.giftIdeas.length - 1}
              />
            ))}
          </View>
        </>
      ) : null}
      {person.about ? (
        <>
          <SectionHeading title="Good to remember" />
          <AppText variant="quote" style={PERSON_STYLES.about}>
            {person.about}
          </AppText>
        </>
      ) : null}
      {lately.length > 0 ? (
        <>
          <SectionHeading title="Lately" />
          <View style={PERSON_STYLES.rows}>
            {lately.map((entry, index) => (
              <LatelyRow key={entry.id} entry={entry} name={person.name} onPress={() => openDay(entry.date)} isLast={index === lately.length - 1} />
            ))}
          </View>
        </>
      ) : null}
    </Screen>
  ) : (
    <PersonMissing />
  );
};
