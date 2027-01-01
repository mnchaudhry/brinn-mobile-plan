import { AppText } from '@/components/app-text';
import { BackHeader } from '@/components/back-header';
import { Button } from '@/components/button';
import { ChipRow } from '@/components/chip-row';
import { Screen } from '@/components/screen';
import { TextArea } from '@/components/text-area';
import { GOAL_NEW_STYLES, HORIZON_OPTIONS } from './goal-new.constants';
import { useGoalNew } from './use-goal-new';

export const GoalNewScreen = () => {
  const { title, setTitle, horizon, setHorizon, canSave, save } = useGoalNew();

  return (
    <Screen
      hasBottomInset
      contentContainerStyle={GOAL_NEW_STYLES.content}
      header={<BackHeader title="What do you want to do?" />}
      footer={<Button title="Next" onPress={save} isDisabled={!canSave} />}
    >
      <TextArea label="Your goal" value={title} onChangeText={setTitle} autoFocus minHeight={107} />
      <AppText variant="buttonSmall" style={GOAL_NEW_STYLES.label}>
        By when?
      </AppText>
      <ChipRow label="By when?" options={HORIZON_OPTIONS} value={horizon} onChange={setHorizon} />
    </Screen>
  );
};
