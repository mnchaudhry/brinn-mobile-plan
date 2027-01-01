import { useVoicePlayer } from '@/hooks/use-voice-player';
import { useStyles } from '@/theme/use-styles';
import { createVoiceNotePlayerStyles } from './voice-note-player.styles';

export const useVoiceNotePlayer = ({ uri }: { uri: string }) => {
  const { styles } = useStyles(createVoiceNotePlayerStyles);
  const player = useVoicePlayer({ uri });

  return { styles, ...player };
};
