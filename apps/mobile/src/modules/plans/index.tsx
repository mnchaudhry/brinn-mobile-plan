import { View } from 'react-native';
import { IconCircle } from '@/components/icon-circle';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ScreenHeader } from '@/components/screen-header';
import { SectionHeading } from '@/components/section-heading';
import { ActiveTask } from './active-task';
import { GoalsSection } from './goals-section';
import { PlanList } from './plan-list';
import { PLANS_STYLES } from './plans.constants';
import { SmallThings } from './small-things';
import { TaskRow } from './task-row';
import { usePlansScreen } from './use-plans-screen';

export const PlansScreen = () => {
  const { main, active, waiting, someday, groups } = usePlansScreen();

  return (
    <Screen
      contentContainerStyle={PLANS_STYLES.content}
      header={
        <View style={PLANS_STYLES.header}>
          <ScreenHeader title="Plans" />
        </View>
      }
    >
      {main ? (
        <>
          <SectionHeading title="Active now" style={PLANS_STYLES.first} />
          <ActiveTask task={main} />
        </>
      ) : null}
      {active.length > 0 ? (
        <View style={PLANS_STYLES.rows}>
          {active.map((task, index) => (
            <TaskRow key={task.id} task={task} minHeight={61} isLast={index === active.length - 1} />
          ))}
        </View>
      ) : null}
      {waiting.length > 0 ? (
        <>
          <SectionHeading title="Waiting on someone" />
          <View style={PLANS_STYLES.rows}>
            {waiting.map(({ id, title, waitingNote }, index) => (
              <ListRow key={id} title={title} note={waitingNote} minHeight={59} leading={<IconCircle icon="waiting" />} isLast={index === waiting.length - 1} />
            ))}
          </View>
        </>
      ) : null}
      <SmallThings />
      <PlanList title="This week" plans={groups.week} isThisWeek />
      <PlanList title="Later this month" plans={groups.laterThisMonth} />
      <GoalsSection />
      <PlanList title="Next month" plans={groups.nextMonth} />
      {someday.length > 0 ? (
        <>
          <SectionHeading title="Someday" />
          <View style={PLANS_STYLES.rows}>
            {someday.map((task, index) => (
              <TaskRow key={task.id} task={task} isLast={index === someday.length - 1} />
            ))}
          </View>
        </>
      ) : null}
    </Screen>
  );
};
