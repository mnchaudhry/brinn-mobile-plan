import { View } from 'react-native';
import { EmptyState } from '@/components/empty-state';
import { SectionHeading } from '@/components/section-heading';
import { TextLink } from '@/components/text-link';
import { GoalCard } from './goal-card';
import { GOALS_SECTION_STYLES } from './goals-section.constants';
import { useGoalsSection } from './use-goals-section';

export const GoalsSection = () => {
  const { goals, openGoals } = useGoalsSection();

  return (
    <>
      <SectionHeading title="Goals">{goals.length > 0 ? <TextLink title="All goals" isUnderlined onPress={openGoals} /> : null}</SectionHeading>
      {goals.length > 0 ? (
        <View style={GOALS_SECTION_STYLES.cards}>
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} onPress={openGoals} />
          ))}
        </View>
      ) : (
        <EmptyState text="No goals yet." action="Add a goal" onAction={openGoals} />
      )}
    </>
  );
};
