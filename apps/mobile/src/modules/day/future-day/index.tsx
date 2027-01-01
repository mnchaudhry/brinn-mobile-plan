import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { useFutureDay } from './use-future-day';

interface Props {
  date: string;
}

export const FutureDay = ({ date }: Props) => {
  const { styles, day, plans, addPlan } = useFutureDay({ date });
  const addButton = <Button title="Add a plan" icon="plus" variant="secondary" onPress={addPlan} style={styles.add} />;

  return (
    <View>
      <AppText variant="title" isHeading>
        {day}
      </AppText>
      {plans.length > 0 ? (
        <View style={styles.plans}>
          {plans.map(({ id, time, title, note }) => (
            <View key={id} accessible style={styles.plan}>
              <AppText variant="label" style={styles.time}>
                {time}
              </AppText>
              <View style={styles.words}>
                <AppText variant="label">{title}</AppText>
                {note ? (
                  <AppText variant="note" color="muted">
                    {note}
                  </AppText>
                ) : null}
              </View>
            </View>
          ))}
          {addButton}
        </View>
      ) : (
        <View style={styles.card}>
          <AppText variant="quote" style={styles.title}>
            Nothing planned yet
          </AppText>
          <AppText color="muted" style={styles.note}>
            When the day comes, you can write about it here.
          </AppText>
          {addButton}
        </View>
      )}
    </View>
  );
};
