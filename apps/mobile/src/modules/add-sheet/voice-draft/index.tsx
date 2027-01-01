import { View } from 'react-native';
import { type Attachment } from '@brinn/domain/entities/entities.types';
import { formatDuration } from '@brinn/domain/rules/times/index';
import { AppText } from '@/components/app-text';
import { IconButton } from '@/components/icon-button';
import { Waveform } from '@/components/waveform';
import { useVoiceDraft } from './use-voice-draft';

interface Props {
  note: Attachment;
  onRemove: (id: string) => void;
}

export const VoiceDraft = ({ note, onRemove }: Props) => {
  const { styles, isPlaying, toggle } = useVoiceDraft({ uri: note.uri });

  return (
    <View style={styles.pill}>
      <IconButton
        icon={isPlaying ? 'stop' : 'playSmall'}
        label={isPlaying ? 'Stop your voice note' : 'Play your voice note'}
        onPress={toggle}
        size={32}
        iconSize={15}
        color="onAccent"
        background="accent"
        isBordered={false}
      />
      <Waveform size="draft" color="lineStrong" />
      <AppText variant="small" color="muted">
        {formatDuration(note.meta ?? 0)}
      </AppText>
      <IconButton icon="close" label="Delete voice note" onPress={() => onRemove(note.id)} size={28} iconSize={15} isBordered={false} />
    </View>
  );
};
