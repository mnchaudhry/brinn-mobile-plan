import { Vector } from '../../vector';
import { JASMINE_CROPS, JASMINE_SHAPES } from './jasmine-picture.constants';

interface Props {
  crop?: keyof typeof JASMINE_CROPS;
}

export const JasminePicture = ({ crop = 'wide' }: Props) => <Vector shapes={JASMINE_SHAPES} viewBox={JASMINE_CROPS[crop]} preserveAspectRatio="xMidYMid slice" />;
