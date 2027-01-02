import { Svg } from 'react-native-svg';
import { OUTFITS, SCARF_ICON } from '@/components/illustrations/outfits/outfits.constants';
import { VectorPaths } from '@/components/vector/vector-paths';
import { ROLL_KEY } from '../achievements.constants';

interface Props {
  outfit: string;
  size: number;
}

export const OutfitPicture = ({ outfit, size }: Props) => {
  const picture = OUTFITS[outfit];

  return picture ? (
    <Svg width={size} height={size} viewBox={picture.crop}>
      <VectorPaths shapes={outfit === ROLL_KEY ? SCARF_ICON : picture.shapes} />
    </Svg>
  ) : null;
};
