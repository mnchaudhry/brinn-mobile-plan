import { type StyleProp, type ViewStyle } from 'react-native';
import { Svg } from 'react-native-svg';
import { type VectorShape } from './vector.types';
import { VectorPaths } from './vector-paths';

interface Props {
  shapes: readonly VectorShape[];
  viewBox: string;
  width?: number | string;
  height?: number | string;
  color?: string;
  strokeWidth?: number;
  preserveAspectRatio?: string;
  style?: StyleProp<ViewStyle>;
}

export const Vector = ({ shapes, viewBox, width = '100%', height = '100%', color, strokeWidth, preserveAspectRatio, style }: Props) => (
  <Svg width={width} height={height} viewBox={viewBox} preserveAspectRatio={preserveAspectRatio} style={style} accessible={false}>
    <VectorPaths shapes={shapes} color={color} strokeWidth={strokeWidth} />
  </Svg>
);
