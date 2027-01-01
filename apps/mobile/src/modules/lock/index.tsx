import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Mascot } from '@/components/mascot';
import { TextLink } from '@/components/text-link';
import { useLock } from './use-lock';

interface Props {
  onUnlock: () => void;
}

export const LockScreen = ({ onUnlock }: Props) => {
  const { styles, insetStyle, hasPasscodeChoice, buttonText, message, unlock } = useLock({ onUnlock });

  return (
    <View accessibilityViewIsModal style={[styles.screen, insetStyle]}>
      <AppText variant="title" isHeading>
        Brinn is locked
      </AppText>
      <AppText color="muted" style={styles.note}>
        Your life stays between us.
      </AppText>
      <Button title={buttonText} icon="padlock" onPress={unlock} style={styles.unlock} />
      {hasPasscodeChoice ? (
        <View style={styles.passcode}>
          <TextLink title="Use my passcode" isUnderlined onPress={unlock} />
        </View>
      ) : null}
      {message ? (
        <AppText variant="note" color="muted" accessibilityLiveRegion="polite" style={styles.message}>
          {message}
        </AppText>
      ) : null}
      <View style={styles.mascot}>
        <Mascot size={230} mood="sleep" />
      </View>
    </View>
  );
};
