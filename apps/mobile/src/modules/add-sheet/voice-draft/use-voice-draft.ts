import { useVoicePlayer } from '@/hooks/use-voice-player';
import { useStyles } from '@/theme/use-styles';
import { createVoiceDraftStyles } from './voice-draft.styles';

export const useVoiceDraft = ({ uri }: { uri: string }) => {
  const { styles } = useStyles(createVoiceDraftStyles);
  const player = useVoicePlayer({ uri });

  return { styles, ...player };
};
