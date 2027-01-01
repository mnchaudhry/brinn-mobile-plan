import { View } from 'react-native';
import { type Entry } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { DayTile } from '@/components/day-tile';
import { Icon } from '@/components/icon';
import { PhotoFrame } from '@/components/photo-frame';
import { PressableScale } from '@/components/pressable-scale';
import { VoiceNotePlayer } from '@/components/voice-note-player';
import { useMemory } from './use-memory';

interface Props {
  entry: Entry;
  isLast: boolean;
}

export const Memory = ({ entry, isLast }: Props) => {
  const { styles, number, day, title, body, photo, voice, open } = useMemory({ entry });

  return (
    <View style={[styles.memory, !isLast && styles.divided]}>
      <PressableScale label={[day, title, body].filter(Boolean).join('. ')} onPress={open}>
        <View style={styles.top}>
          <DayTile entry={entry} day={number} height={46} hasPhoto={false} />
          <View style={styles.words}>
            <AppText variant="small" color="muted" style={styles.day}>
              {day}
            </AppText>
            <AppText variant="quote">
              {title}
            </AppText>
          </View>
          {entry.locked ? <Icon name="lock" size={20} color="muted" /> : null}
        </View>
        {photo ? (
          <View style={styles.photo}>
            <PhotoFrame uri={photo.uri} label={`Photo from ${day}`} height={196} radius={18} />
          </View>
        ) : null}
        {body ? <AppText style={styles.body}>{body}</AppText> : null}
      </PressableScale>
      {voice ? (
        <View style={styles.photo}>
          <VoiceNotePlayer note={voice} size="memory" />
        </View>
      ) : null}
    </View>
  );
};
