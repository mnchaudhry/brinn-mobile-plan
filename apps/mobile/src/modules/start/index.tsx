import { Pressable, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { AppText } from '@/components/app-text';
import { Mascot } from '@/components/mascot';
import { createLetterEntrance, createRiseEntrance } from './start.animations';
import { TAGLINE } from './start.constants';
import { useStart } from './use-start';
import { Wordmark } from './wordmark';

export const StartScreen = () => {
  const { styles, insetStyle, goOn } = useStart();

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Brinn. ${TAGLINE}. Continue`} onPress={goOn} style={[styles.screen, insetStyle]}>
      <View style={styles.wordmark}>
        <Wordmark />
      </View>
      <Animated.View entering={createLetterEntrance({ delay: 2150, duration: 600, distance: 24 })} style={styles.tagline}>
        <AppText style={styles.taglineText}>{TAGLINE}</AppText>
      </Animated.View>
      <Animated.View entering={createRiseEntrance()} style={styles.mascot}>
        <Mascot size={300} />
      </Animated.View>
    </Pressable>
  );
};
