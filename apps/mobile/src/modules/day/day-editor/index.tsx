import { View } from 'react-native';
import { type Entry } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PhotoFrame } from '@/components/photo-frame';
import { TextArea } from '@/components/text-area';
import { TextField } from '@/components/text-field';
import { VoiceNotePlayer } from '@/components/voice-note-player';
import { type DayDraft } from '../day.types';
import { useDayEditor } from './use-day-editor';

interface Props {
  entry: Entry;
  draft: DayDraft;
  onChange: (changes: Partial<DayDraft>) => void;
}

export const DayEditor = ({ entry, draft, onChange }: Props) => {
  const { styles, day, photos, voices } = useDayEditor({ entry });

  return (
    <View>
      <AppText color="muted">{day}</AppText>
      <TextField label="Title" value={draft.title} onChangeText={(title) => onChange({ title })} style={styles.title} />
      {photos.map(({ id, uri }) => (
        <View key={id} style={styles.photo}>
          <PhotoFrame uri={uri} label={`Photo from ${day}`} height={214} />
        </View>
      ))}
      <TextArea label="What you wrote" value={draft.body} onChangeText={(body) => onChange({ body })} minHeight={156} style={styles.body} />
      {voices.map((voice) => (
        <View key={voice.id} style={styles.photo}>
          <VoiceNotePlayer note={voice} />
        </View>
      ))}
    </View>
  );
};
