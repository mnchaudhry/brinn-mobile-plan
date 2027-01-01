import { type MascotShape } from '@brinn/domain/entities/entities.types';
import { Mascot } from '@/components/mascot';
import { PressableScale } from '@/components/pressable-scale';
import { SHAPE_LABELS } from '../meet.constants';
import { useShapeTile } from './use-shape-tile';

interface Props {
  shape: MascotShape;
  color: string | null;
  isSelected: boolean;
  onPick: (shape: MascotShape) => void;
}

export const ShapeTile = ({ shape, color, isSelected, onPick }: Props) => {
  const { styles, ownColor, background } = useShapeTile({ shape, color });
  const tileStyle = [styles.tile, { backgroundColor: background }, isSelected && styles.selected];

  return (
    <PressableScale label={SHAPE_LABELS[shape]} accessibilityState={{ selected: isSelected }} onPress={() => onPick(shape)} style={tileStyle}>
      <Mascot size={62} shape={shape} color={ownColor} wearing={null} />
    </PressableScale>
  );
};
