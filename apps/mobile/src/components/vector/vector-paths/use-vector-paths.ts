import { useMemo } from 'react';
import { type PathProps } from 'react-native-svg';
import { type ThemeColors } from '@brinn/tokens/colors.types';
import { useTheme } from '@/theme/use-theme';
import { type VectorColor, type VectorShape } from '../vector.types';

const isColorName = (color: string, colors: ThemeColors): color is keyof ThemeColors => color in colors;

const resolve = (color: VectorColor | undefined, current: string, colors: ThemeColors) => {
  if (!color) return 'none';
  if (color === 'current') return current;
  return isColorName(color, colors) ? colors[color] : color;
};

export const useVectorPaths = ({ shapes, color, strokeWidth }: { shapes: readonly VectorShape[]; color?: string; strokeWidth?: number }) => {
  const { colors } = useTheme();
  const paths = useMemo(() => {
    const current = color ?? colors.ink;
    return shapes.map((shape): { id: string; path: PathProps } => ({
      id: shape.d,
      path: {
      d: shape.d,
      fill: resolve(shape.fill, current, colors),
      fillRule: shape.fillRule,
      stroke: resolve(shape.stroke, current, colors),
      strokeWidth: shape.strokeWidth ?? strokeWidth,
      strokeLinecap: shape.isRound ? 'round' : undefined,
      strokeLinejoin: shape.isRound ? 'round' : undefined,
      opacity: shape.opacity,
      },
    }));
  }, [shapes, color, strokeWidth, colors]);

  return { paths };
};
