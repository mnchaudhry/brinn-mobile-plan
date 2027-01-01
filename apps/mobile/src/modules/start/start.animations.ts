import { Easing, Keyframe } from 'react-native-reanimated';
import { FALL, GLIDE, MASCOT_RISE } from './start.constants';

export const createLetterEntrance = ({ delay, duration, distance }: { delay: number; duration: number; distance: number }) =>
  new Keyframe({ 0: { opacity: 0, transform: [{ translateY: distance }] }, 100: { opacity: 1, transform: [{ translateY: 0 }], easing: GLIDE } }).duration(duration).delay(delay);

export const createRiseEntrance = () => new Keyframe({ 0: { transform: [{ translateY: MASCOT_RISE }] }, 100: { transform: [{ translateY: 0 }], easing: GLIDE } }).duration(800);

export const createDropEntrance = ({ unit }: { unit: number }) =>
  new Keyframe({
    0: { transform: [{ translateY: -560 * unit }] },
    62: { transform: [{ translateY: 0 }], easing: FALL },
    80: { transform: [{ translateY: -22 * unit }], easing: Easing.out(Easing.quad) },
    100: { transform: [{ translateY: 0 }], easing: Easing.in(Easing.quad) },
  })
    .duration(700)
    .delay(1450);
