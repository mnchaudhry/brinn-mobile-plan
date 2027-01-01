import { MASCOT_FACE } from '@brinn/tokens/colors.constants';
import { ANIMATED_ELLIPSE } from '../mascot.constants';
import { type EyeMotion, type Point, type Radii } from '../mascot.types';
import { useMascotEye } from './use-mascot-eye';

interface Props {
  center: Point;
  eye: Radii;
  pupil: Radii;
  motion: EyeMotion;
}

export const MascotEye = ({ center, eye, pupil, motion }: Props) => {
  const { whiteProps, pupilProps } = useMascotEye({ center, eye, pupil, motion });

  return (
    <>
      <ANIMATED_ELLIPSE fill={MASCOT_FACE.eye} cx={center.x} cy={center.y} rx={eye.rx} ry={eye.ry} animatedProps={whiteProps} />
      <ANIMATED_ELLIPSE fill={MASCOT_FACE.pupil} cx={center.x} cy={center.y} rx={pupil.rx} ry={pupil.ry} animatedProps={pupilProps} />
    </>
  );
};
