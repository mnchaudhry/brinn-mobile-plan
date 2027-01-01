import { useEffect, useState } from 'react';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { SAMPLE_PLAY_MS, SAMPLE_VOICE } from './voice-player.constants';

export const useVoicePlayer = ({ uri }: { uri: string }) => {
  const isSample = uri === SAMPLE_VOICE;
  const player = useAudioPlayer(isSample ? null : uri);
  const status = useAudioPlayerStatus(player);
  const [isSamplePlaying, setIsSamplePlaying] = useState(false);
  const isPlaying = isSample ? isSamplePlaying : status.playing;
  const progress = isPlaying && status.duration > 0 ? status.currentTime / status.duration : 1;

  const playFromStart = async () => {
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
    if (status.didJustFinish || status.currentTime >= status.duration) await player.seekTo(0);
    player.play();
  };

  const toggle = () => {
    if (isSample) setIsSamplePlaying(!isSamplePlaying);
    else if (isPlaying) player.pause();
    else void playFromStart();
  };

  useEffect(() => {
    if (!isSamplePlaying) return;
    const timer = setTimeout(() => setIsSamplePlaying(false), SAMPLE_PLAY_MS);
    return () => clearTimeout(timer);
  }, [isSamplePlaying]);

  return { isPlaying, progress, toggle };
};
