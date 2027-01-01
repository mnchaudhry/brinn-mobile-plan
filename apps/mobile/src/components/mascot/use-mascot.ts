import { useMemo } from 'react';
import { useAnimatedProps } from 'react-native-reanimated';
import { deriveAccent } from '@brinn/tokens/accent/index';
import { useLook } from '@/hooks/use-look';
import { useTheme } from '@/theme/use-theme';
import { OUTFITS } from '../illustrations/outfits/outfits.constants';
import { CANVAS, FACE_HEIGHT, FACE_WIDTH } from './mascot.constants';
import { MASCOT_DRAWINGS } from './mascot-drawings.constants';
import { type MascotOptions } from './mascot.types';
import { useEyeMotion } from './use-eye-motion';

export const useMascot = ({ shape, color, mood, wearing, size }: MascotOptions) => {
  const look = useLook();
  const { colors, isDark } = useTheme();
  const { containerRef, breathStyle, motion } = useEyeMotion({ mood });
  const unit = size / FACE_WIDTH;
  const drawing = MASCOT_DRAWINGS[shape ?? look.shape];
  const outfitKey = wearing === undefined ? look.wearing : wearing;
  const outfit = outfitKey ? OUTFITS[outfitKey] : undefined;
  const { accent, accentSoft } = useMemo(() => (color ? deriveAccent({ color, isDark }) : colors), [color, isDark, colors]);
  const happyProps = useAnimatedProps(() => ({ strokeOpacity: motion.gladness.get() }));
  const boxStyle = { width: size, height: FACE_HEIGHT * unit };
  const canvas = { left: CANVAS.x * unit, top: CANVAS.y * unit, width: CANVAS.width * unit, height: CANVAS.height * unit };

  return { containerRef, breathStyle, boxStyle, canvas, motion, happyProps, drawing, outfit, accent, accentSoft };
};
