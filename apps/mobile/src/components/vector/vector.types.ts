import { type ColorName } from '@brinn/tokens/colors.types';

export type VectorColor = ColorName | 'current' | `#${string}`;

export interface VectorShape {
  d: string;
  fill?: VectorColor;
  stroke?: VectorColor;
  strokeWidth?: number;
  isRound?: boolean;
  opacity?: number;
  fillRule?: 'evenodd';
}
