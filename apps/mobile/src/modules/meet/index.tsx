import { ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { AppText } from '@/components/app-text';
import { BackHeader } from '@/components/back-header';
import { Button } from '@/components/button';
import { KeyboardSpace } from '@/components/keyboard-space';
import { Mascot } from '@/components/mascot';
import { StepProgress } from '@/components/step-progress';
import { MeetForm } from './meet-form';
import { useMeet } from './use-meet';

interface Props {
  isInSettings?: boolean;
}

export const MeetScreen = ({ isInSettings = false }: Props) => {
  const { styles, paddings, stageStyle, mascotStyle, form, save } = useMeet({ isInSettings });

  return (
    <KeyboardSpace style={[styles.screen, { paddingTop: paddings.top }]}>
      <ScrollView bounces={false} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {isInSettings ? (
          <BackHeader />
        ) : (
          <View style={styles.top}>
            <StepProgress step={1} of={6} />
          </View>
        )}
        <Animated.View style={[styles.stage, stageStyle]}>
          <Animated.View style={mascotStyle}>
            <Mascot size={270} />
          </Animated.View>
        </Animated.View>
        <View style={[styles.panel, { paddingBottom: paddings.bottom }]}>
          <AppText variant="title" isHeading>
            Who do you want by your side?
          </AppText>
          <MeetForm form={form} />
          <View style={styles.saveGap} />
          <Button title={isInSettings ? 'Save' : 'Nice to meet you'} onPress={save} style={styles.save} />
        </View>
      </ScrollView>
    </KeyboardSpace>
  );
};
