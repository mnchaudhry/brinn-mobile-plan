import { Fragment } from 'react';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { IconCircle } from '@/components/icon-circle';
import { ListRow } from '@/components/list-row';
import { SectionHeading } from '@/components/section-heading';
import { BirthdayCard } from '../birthday-card';
import { DayTimeline } from '../day-timeline';
import { GiftList } from '../gift-list';
import { FUTURE_DAY_STYLES } from './future-day.constants';
import { useFutureDay } from './use-future-day';

interface Props {
  date: string;
}

export const FutureDay = ({ date }: Props) => {
  const { view, addPlan } = useFutureDay({ date });

  return (
    <>
      {view.birthdays.length > 0 ? (
        view.birthdays.map((person) => <BirthdayCard key={person.id} person={person} />)
      ) : (
        <AppText variant="title" isHeading>
          {view.title}
        </AppText>
      )}
      {view.note ? (
        <AppText color="muted" style={FUTURE_DAY_STYLES.note}>
          {view.note}
        </AppText>
      ) : null}
      {view.goal ? <ListRow isLast title={view.goal.title} note={view.goal.note} leading={<IconCircle icon="moon" />} /> : null}
      {view.giftPerson ? <GiftList person={view.giftPerson} /> : null}
      {view.agenda.length > 0 ? <DayTimeline items={view.agenda} /> : null}
      {view.birthdays.map((person) =>
        person.giftIdeas.length > 0 ? (
          <Fragment key={person.id}>
            <SectionHeading title="Gift ideas" />
            <GiftList person={person} />
          </Fragment>
        ) : null,
      )}
      {view.reminders.length > 0 ? (
        <>
          <SectionHeading title="Good to know" />
          {view.reminders.map(({ id, title, note, icon }, index) => (
            <ListRow key={id} isLast={index === view.reminders.length - 1} title={title} note={note} leading={<IconCircle icon={icon} iconSize={23} />} />
          ))}
        </>
      ) : null}
      {view.birthdays.length === 0 ? <Button title="Add a plan" icon="plus" variant="secondary" onPress={addPlan} style={FUTURE_DAY_STYLES.add} /> : null}
    </>
  );
};
