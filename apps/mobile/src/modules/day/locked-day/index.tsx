import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { TextLink } from '@/components/text-link';
import { useLockedDay } from './use-locked-day';

interface Props {
  date: string;
  onUnlock: () => void;
}

export const LockedDay = ({ date, onUnlock }: Props) => {
  const { styles, day, hasPasscodeChoice, buttonText, message, unlock } = useLockedDay({ date, onUnlock });

  return (
    <View>
      <AppText color="muted">{day}</AppText>
      <AppText variant="title" isHeading style={styles.title}>
        Locked page
      </AppText>
      <AppText color="muted" style={styles.note}>
        Only you can open it. It stays out of search, answers and new reports.
      </AppText>
      <PressableScale label={buttonText} onPress={unlock} hitSlop={2} style={styles.unlock}>
        <Icon name="lock" size={18} color="onAccent" />
        <AppText variant="buttonBold" color="onAccent" accessibilityLiveRegion="polite">
          {buttonText}
        </AppText>
      </PressableScale>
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
    </View>
  );
};
