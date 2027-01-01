import { useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import type Animated from 'react-native-reanimated';
import { measure, type FrameInfo, useAnimatedRef, useAnimatedStyle, useFrameCallback, useReducedMotion, useSharedValue } from 'react-native-reanimated';
import { gazePoint, restingPoint, smileCount } from '@/lib/gaze';
import { BLINK_MS, FACE_WIDTH, LOOK_MS, MAX_PUPIL_OFFSET, REST_PUPIL_Y } from './mascot.constants';
import { type MascotMood } from './mascot.types';

export const useEyeMotion = ({ mood }: { mood: MascotMood }) => {
  const containerRef = useAnimatedRef<Animated.View>();
  const isStill = useReducedMotion();
  const pupilX = useSharedValue(0);
  const pupilY = useSharedValue(REST_PUPIL_Y);
  const openness = useSharedValue(1);
  const gladness = useSharedValue(0);
  const breath = useSharedValue(1);
  const memory = useSharedValue({ bornAt: 0, driftAt: 0, driftX: 0, driftY: 0, blinkAt: 0, gazeId: 0, gazeAt: -LOOK_MS, smiles: 0, smiledAt: -1000 });
  const breathStyle = useAnimatedStyle(() => ({ transform: [{ scaleY: breath.get() }], transformOrigin: '50% 100%' }));

  const getTarget = (now: number) => {
    'worklet';
    const state = memory.get();
    if (mood === 'think') return { x: Math.cos(now / 520) * 26, y: -24 + Math.sin(now / 520) * 10 };
    const isGazing = now - state.gazeAt < LOOK_MS;
    const point = isGazing ? gazePoint.get() : restingPoint.get();
    const box = point ? measure(containerRef) : null;
    if (!point || !box || box.width === 0) return { x: state.driftX, y: state.driftY };
    const unit = FACE_WIDTH / box.width;
    const dx = (point.x - box.pageX) * unit - 450;
    const dy = (point.y - box.pageY) * unit - 300;
    const length = Math.hypot(dx, dy) || 1;
    const offset = Math.min(MAX_PUPIL_OFFSET, length * 0.28);
    const sway = isGazing ? 0 : 0.2;
    return { x: (dx / length) * offset + state.driftX * sway, y: (dy / length) * offset + state.driftY * sway };
  };

  const advance = ({ timestamp: now }: FrameInfo) => {
    'worklet';
    const state = { ...memory.get() };
    if (state.bornAt === 0) {
      state.bornAt = now;
      state.blinkAt = now + 900 + Math.random() * 2200;
      state.gazeId = gazePoint.get()?.id ?? 0;
      state.smiles = smileCount.get();
    }
    if (now > state.driftAt) {
      state.driftAt = now + 1600 + Math.random() * 2600;
      state.driftX = (Math.random() - 0.5) * 60;
      state.driftY = (Math.random() - 0.5) * 36;
    }
    const gazeId = gazePoint.get()?.id ?? 0;
    if (gazeId !== state.gazeId) {
      state.gazeId = gazeId;
      state.gazeAt = now;
    }
    if (smileCount.get() !== state.smiles) {
      state.smiles = smileCount.get();
      state.smiledAt = now;
    }
    if (now > state.blinkAt + BLINK_MS) state.blinkAt = now + (mood === 'sleepy' ? 1700 : 2600) + Math.random() * 3200;
    memory.set(state);

    const target = getTarget(now);
    pupilX.set(pupilX.get() + (target.x - pupilX.get()) * 0.16);
    pupilY.set(pupilY.get() + (target.y - pupilY.get()) * 0.16);
    const blink = now >= state.blinkAt ? Math.abs((now - state.blinkAt) / (BLINK_MS / 2) - 1) : 1;
    openness.set(Math.max(0.08, Math.min(1, blink)) * (mood === 'listen' ? 1.07 : 1));
    const age = now - state.bornAt;
    const isGlad = (mood === 'happy' && age > 250 && age < 1700) || now - state.smiledAt < 420;
    gladness.set(isGlad ? 1 : 0);
    const isAsleep = mood === 'sleep';
    breath.set(1 + Math.sin(now / (isAsleep ? 1300 : 900)) * (isAsleep ? 0.018 : 0.008));
  };

  const { setActive } = useFrameCallback(advance, false);

  const followFocus = useCallback(() => {
    setActive(!isStill);
    return () => setActive(false);
  }, [isStill, setActive]);

  useFocusEffect(followFocus);

  return { containerRef, breathStyle, motion: { pupilX, pupilY, openness, gladness } };
};
