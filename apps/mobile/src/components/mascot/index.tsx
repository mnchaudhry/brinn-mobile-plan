import { type MascotShape } from '@brinn/domain/entities/entities.types';
import { MASCOT_FACE } from '@brinn/tokens/colors.constants';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { Ellipse, G, Path, Svg } from 'react-native-svg';
import { VectorPaths } from '../vector/vector-paths';
import { MascotEye } from './mascot-eye';
import { ANIMATED_PATH, CANVAS, FACE_STROKE } from './mascot.constants';
import { type MascotMood } from './mascot.types';
import { useMascot } from './use-mascot';

interface Props {
  size: number;
  mood?: MascotMood;
  shape?: MascotShape;
  color?: string;
  wearing?: string | null;
}

export const Mascot = ({ size, mood = 'idle', shape, color, wearing }: Props) => {
  const { containerRef, breathStyle, boxStyle, canvas, motion, happyProps, drawing, outfit, accent, accentSoft } = useMascot({ size, mood, shape, color, wearing });

  return (
    <Animated.View ref={containerRef} style={[boxStyle, breathStyle]} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={canvas.width} height={canvas.height} viewBox={`${CANVAS.x} ${CANVAS.y} ${CANVAS.width} ${CANVAS.height}`} style={[StyleSheet.absoluteFill, { left: canvas.left, top: canvas.top }]}>
        <Path d={drawing.body} fill={accent} />
        {mood === 'sleep'
          ? drawing.sleep.map((d) => <Path key={d} d={d} stroke={MASCOT_FACE.pupil} strokeWidth={FACE_STROKE} strokeLinecap="round" fill="none" />)
          : drawing.eyes.map((center) => <MascotEye key={center.x} center={center} eye={drawing.eye} pupil={drawing.pupil} motion={motion} />)}
        {mood === 'sleep'
          ? null
          : drawing.happy.map((d) => (
              <ANIMATED_PATH key={d} d={d} stroke={MASCOT_FACE.pupil} strokeWidth={FACE_STROKE} strokeLinecap="round" fill="none" strokeOpacity={0} animatedProps={happyProps} />
            ))}
        <Ellipse {...drawing.mouth} fill={accentSoft} />
        {outfit ? (
          <G transform={drawing.slots[outfit.slot] || undefined}>
            <VectorPaths shapes={outfit.shapes} />
          </G>
        ) : null}
      </Svg>
    </Animated.View>
  );
};
