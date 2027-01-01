import { View } from 'react-native';
import { formatDuration } from '@brinn/domain/rules/times/index';
import { AppText } from '@/components/app-text';
import { IconButton } from '@/components/icon-button';
import { Mascot } from '@/components/mascot';
import { PressableScale } from '@/components/pressable-scale';
import { Icon } from '@/components/icon';
import { ListeningBars } from '../listening-bars';
import { MicRefused } from '../mic-refused';
import { useVoiceRecorder } from './use-voice-recorder';

interface Props {
  onDone: (uri: string, seconds: number) => void;
  onStop: () => void;
}

export const VoiceRecorder = ({ onDone, onStop }: Props) => {
  const { styles, isRefused, name, seconds, level, finish } = useVoiceRecorder({ onDone, onStop });

  return isRefused ? (
    <MicRefused onStop={onStop} />
  ) : (
    <>
      <View style={styles.top}>
        <AppText variant="note" color="muted">
          {name} is listening
        </AppText>
        <IconButton icon="close" iconSize={20} label="Stop listening" onPress={onStop} />
      </View>
      <AppText variant="hero" accessibilityRole="timer">
        {formatDuration(seconds)}
      </AppText>
      <AppText variant="note" color="muted">
        Take your time. Pausing won’t cut you off.
      </AppText>
      <View style={styles.stage}>
        <Mascot size={108} mood="listen" />
        <ListeningBars level={level} />
      </View>
      <PressableScale label="Done" onPress={finish} style={styles.done}>
        <Icon name="checkTall" size={18} color="onAccent" />
        <AppText variant="buttonBold" color="onAccent">
          Done
        </AppText>
      </PressableScale>
      <PressableScale label="Type instead" onPress={onStop} style={styles.type}>
        <AppText variant="buttonBold" style={styles.underlined}>
          Type instead
        </AppText>
      </PressableScale>
    </>
  );
};
