import { View } from 'react-native';
import { type Entry } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { FileChip } from '@/components/file-chip';
import { Icon } from '@/components/icon';
import { PhotoFrame } from '@/components/photo-frame';
import { VoiceNotePlayer } from '@/components/voice-note-player';
import { DayAbout } from '../day-about';
import { useWrittenDay } from './use-written-day';
import { WRITTEN_DAY_STYLES } from './written-day.constants';

interface Props {
  entry: Entry;
  error: string;
}

export const WrittenDay = ({ entry, error }: Props) => {
  const { day, title, source, photos, voices, files } = useWrittenDay({ entry });

  return (
    <View>
      <View style={WRITTEN_DAY_STYLES.date}>
        <AppText color="muted">{day}</AppText>
        {entry.locked ? (
          <View style={WRITTEN_DAY_STYLES.locked}>
            <Icon name="lock" size={16} color="muted" />
            <AppText color="muted">Locked</AppText>
          </View>
        ) : null}
      </View>
      <AppText variant="title" isHeading style={WRITTEN_DAY_STYLES.title}>
        {title}
      </AppText>
      {error ? (
        <AppText variant="note" color="muted" accessibilityLiveRegion="polite" style={WRITTEN_DAY_STYLES.error}>
          {error}
        </AppText>
      ) : null}
      {photos.map(({ id, uri }) => (
        <View key={id} style={WRITTEN_DAY_STYLES.part}>
          <PhotoFrame uri={uri} label={`Photo from ${day}`} height={214} />
        </View>
      ))}
      {entry.body ? (
        <>
          <AppText variant="small" color="muted" style={WRITTEN_DAY_STYLES.source}>
            {source}
          </AppText>
          <AppText selectable style={WRITTEN_DAY_STYLES.body}>
            {entry.body}
          </AppText>
        </>
      ) : null}
      {voices.map((voice) => (
        <View key={voice.id} style={WRITTEN_DAY_STYLES.part}>
          <VoiceNotePlayer note={voice} />
        </View>
      ))}
      {files.map(({ id, name, size }) => (
        <View key={id} style={WRITTEN_DAY_STYLES.part}>
          <FileChip name={name} note={size} />
        </View>
      ))}
      <DayAbout entry={entry} />
    </View>
  );
};
