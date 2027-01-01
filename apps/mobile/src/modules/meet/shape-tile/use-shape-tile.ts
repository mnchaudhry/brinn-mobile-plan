import { type MascotShape } from '@brinn/domain/entities/entities.types';
import { deriveAccent } from '@brinn/tokens/accent/index';
import { MASCOT_SHAPE_COLORS } from '@brinn/tokens/colors.constants';
import { useStyles } from '@/theme/use-styles';
import { createShapeTileStyles } from './shape-tile.styles';

export const useShapeTile = ({ shape, color }: { shape: MascotShape; color: string | null }) => {
  const { styles, isDark } = useStyles(createShapeTileStyles);
  const ownColor = color ?? MASCOT_SHAPE_COLORS[shape];

  return { styles, ownColor, background: deriveAccent({ color: ownColor, isDark }).wash0 };
};
