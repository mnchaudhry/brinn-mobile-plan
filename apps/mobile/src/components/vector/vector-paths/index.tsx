import { Path } from 'react-native-svg';
import { type VectorShape } from '../vector.types';
import { useVectorPaths } from './use-vector-paths';

interface Props {
  shapes: readonly VectorShape[];
  color?: string;
  strokeWidth?: number;
}

export const VectorPaths = ({ shapes, color, strokeWidth }: Props) => {
  const { paths } = useVectorPaths({ shapes, color, strokeWidth });

  return paths.map(({ id, path }) => <Path key={id} {...path} />);
};
