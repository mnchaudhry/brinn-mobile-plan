import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { BackHeader } from '@/components/back-header';
import { Screen } from '@/components/screen';
import { SectionHeading } from '@/components/section-heading';
import { AchievementSheet } from './achievement-sheet';
import { ACHIEVEMENTS_STYLES } from './achievements.constants';
import { EarnedBadge } from './earned-badge';
import { StillRow } from './still-row';
import { StreakCard } from './streak-card';
import { useAchievementsScreen } from './use-achievements-screen';

export const AchievementsScreen = () => {
  const { mascotName, roll, earned, still, count, opened, open, close, wear } = useAchievementsScreen();

  return (
    <Screen hasBottomInset contentContainerStyle={ACHIEVEMENTS_STYLES.content} header={<BackHeader title="Achievements" />}>
      <AppText color="muted">Each one gives {mascotName} something to wear.</AppText>
      {roll ? <StreakCard roll={roll} onPress={() => open(roll.key)} /> : null}
      {earned.length > 0 ? (
        <>
          <SectionHeading title="Earned" style={ACHIEVEMENTS_STYLES.heading}>
            <AppText variant="note" color="muted">
              {count}
            </AppText>
          </SectionHeading>
          <View style={ACHIEVEMENTS_STYLES.earned}>
            {earned.map((achievement) => (
              <EarnedBadge key={achievement.key} achievement={achievement} onPress={() => open(achievement.key)} />
            ))}
          </View>
        </>
      ) : null}
      {still.length > 0 ? (
        <>
          <SectionHeading title="Still to earn" style={ACHIEVEMENTS_STYLES.heading} />
          <View style={ACHIEVEMENTS_STYLES.still}>
            {still.map((achievement, index) => (
              <StillRow key={achievement.key} achievement={achievement} onPress={() => open(achievement.key)} isLast={index === still.length - 1} />
            ))}
          </View>
        </>
      ) : null}
      {opened ? <AchievementSheet achievement={opened} onClose={close} onWear={() => wear(opened.key)} /> : null}
    </Screen>
  );
};
