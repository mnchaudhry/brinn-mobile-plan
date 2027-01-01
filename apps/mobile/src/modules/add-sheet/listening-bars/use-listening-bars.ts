import { useEffect } from 'react';
import { Easing, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { BAR_BEAT_MS } from './listening-bars.constants';

export const useListeningBars = ({ level }: { level: number }) => {
  const isStill = useReducedMotion();
  const time = useSharedValue(0);
  const loudness = useSharedValue(level);

  useEffect(() => {
    if (!isStill) time.set(withRepeat(withTiming(1, { duration: BAR_BEAT_MS, easing: Easing.linear }), -1));
  }, [isStill, time]);

  useEffect(() => {
    loudness.set(withTiming(level, { duration: 120 }));
  }, [level, loudness]);

  return { time, loudness };
};
