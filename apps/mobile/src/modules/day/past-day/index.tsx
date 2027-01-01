import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { IconButton } from '@/components/icon-button';
import { usePastDay } from './use-past-day';

interface Props {
  date: string;
}

export const PastDay = ({ date }: Props) => {
  const { styles, day, title, note, talk, write, addPhoto } = usePastDay({ date });

  return (
    <View>
      <AppText variant="title" isHeading>
        {day}
      </AppText>
      <View style={styles.card}>
        <AppText variant="quote" style={styles.title}>
          {title}
        </AppText>
        <AppText color="muted" style={styles.note}>
          {note}
        </AppText>
        <View style={styles.actions}>
          <Button title="Talk" icon="mic" onPress={talk} />
          <IconButton icon="pencil" label="Type" size={44} background="surface" onPress={write} />
          <IconButton icon="camera" iconSize={23} label="Add a photo" size={44} background="surface" onPress={addPhoto} />
        </View>
      </View>
    </View>
  );
};
