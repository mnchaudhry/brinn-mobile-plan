import { useAnimatedProps } from 'react-native-reanimated';
import { type EyeMotion, type Point, type Radii } from '../mascot.types';

export const useMascotEye = ({ center, eye, pupil, motion }: { center: Point; eye: Radii; pupil: Radii; motion: EyeMotion }) => {
  const { pupilX, pupilY, openness, gladness } = motion;

  const whiteProps = useAnimatedProps(() => ({ ry: eye.ry * openness.get(), fillOpacity: 1 - gladness.get() }));

  const pupilProps = useAnimatedProps(() => ({
    cx: center.x + pupilX.get(),
    cy: center.y + pupilY.get() * openness.get(),
    ry: pupil.ry * openness.get(),
    fillOpacity: 1 - gladness.get(),
  }));

  return { whiteProps, pupilProps };
};
