import { Svg } from 'react-native-svg';
import { OUTFITS, SCARF_ICON } from '@/components/illustrations/outfits/outfits.constants';
import { VectorPaths } from '@/components/vector/vector-paths';
import { ROLL_KEY } from '../achievements.constants';

interface Props {
  outfit: string;
  size: number;
}

export const OutfitPicture = ({ outfit, size }: Props) => {
  const shapes = outfit === ROLL_KEY ? SCARF_ICON : OUTFITS[outfit]?.shapes;

  return shapes ? (
    <Svg width={size} height={size} viewBox={OUTFITS[outfit]?.crop ?? '120 -120 700 900'}>
      <VectorPaths shapes={shapes} />
    </Svg>
  ) : null;
};
