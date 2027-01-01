import { View } from 'react-native';
import { type Person } from '@brinn/domain/entities/entities.types';
import { Icon } from '@/components/icon';
import { ListRow } from '@/components/list-row';
import { GIFT_LIST_STYLES } from './gift-list.constants';
import { useGiftList } from './use-gift-list';

interface Props {
  person: Person;
}

export const GiftList = ({ person }: Props) => {
  const { openPerson } = useGiftList({ id: person.id });

  return (
    <View style={GIFT_LIST_STYLES.rows}>
      {person.giftIdeas.map(({ id, title, note }, index) => (
        <ListRow key={id} title={title} note={note} leading={<Icon name="gift" size={24} color="muted" />} onPress={openPerson} isLast={index === person.giftIdeas.length - 1} />
      ))}
    </View>
  );
};
