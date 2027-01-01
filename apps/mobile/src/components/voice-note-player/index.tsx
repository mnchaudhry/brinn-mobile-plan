import { View } from 'react-native';
import { type Attachment } from '@brinn/domain/entities/entities.types';
import { formatDuration } from '@brinn/domain/rules/times/index';
import { AppText } from '../app-text';
import { IconButton } from '../icon-button';
import { Waveform } from '../waveform';
import { useVoiceNotePlayer } from './use-voice-note-player';

interface Props {
  note: Attachment;
  size?: 'page' | 'memory';
}

export const VoiceNotePlayer = ({ note, size = 'page' }: Props) => {
  const { styles, isPlaying, progress, toggle } = useVoiceNotePlayer({ uri: note.uri });

  return (
    <View style={[styles.pill, size === 'memory' && styles.compact]}>
      <IconButton
        icon={isPlaying ? 'stop' : 'play'}
        label={isPlaying ? 'Stop your voice note' : 'Play your voice note'}
        onPress={toggle}
        size={38}
        iconSize={size === 'page' ? 24 : 20}
        color="onAccent"
        background="accent"
        isBordered={false}
      />
      <Waveform size={size} progress={progress} />
      <AppText variant="note" color="muted">
        {formatDuration(note.meta ?? 0)}
      </AppText>
    </View>
  );
};
