import { useEffect, useState } from 'react';
import { RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { useSettings } from '@/hooks/use-settings';
import { useStyles } from '@/theme/use-styles';
import { RECORDER_POLL_MS } from './voice-recorder.constants';
import { createVoiceRecorderStyles } from './voice-recorder.styles';
import { getVoiceLevel } from './voice-recorder.utils';

interface VoiceRecorderInput {
  onDone: (uri: string, seconds: number) => void;
  onStop: () => void;
}

export const useVoiceRecorder = ({ onDone, onStop }: VoiceRecorderInput) => {
  const { styles } = useStyles(createVoiceRecorderStyles);
  const { mascotName } = useSettings();
  const recorder = useAudioRecorder({ ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true });
  const { durationMillis, metering } = useAudioRecorderState(recorder, RECORDER_POLL_MS);
  const [isRefused, setIsRefused] = useState(false);
  const seconds = Math.floor(durationMillis / 1000);

  const finish = async () => {
    if (durationMillis === 0) return onStop();
    await recorder.stop();
    if (recorder.uri) onDone(recorder.uri, Math.max(1, seconds));
  };

  useEffect(() => {
    let isLeaving = false;
    const start = async () => {
      const { granted } = await requestRecordingPermissionsAsync();
      if (isLeaving) return;
      if (!granted) return setIsRefused(true);
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      if (!isLeaving) recorder.record();
    };
    void start();
    return () => {
      isLeaving = true;
      void setAudioModeAsync({ allowsRecording: false });
    };
  }, [recorder]);

  return { styles, isRefused, name: mascotName, seconds, level: getVoiceLevel(metering), finish: () => void finish() };
};
