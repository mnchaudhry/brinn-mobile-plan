import { type MascotShape, type OutfitSlot } from '@brinn/domain/entities/entities.types';
import { type SharedValue } from 'react-native-reanimated';

export type MascotMood = 'idle' | 'happy' | 'think' | 'listen' | 'sleep' | 'sleepy';

export interface Radii {
  rx: number;
  ry: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface MascotDrawing {
  body: string;
  eyes: readonly Point[];
  eye: Radii;
  pupil: Radii;
  happy: readonly string[];
  sleep: readonly string[];
  mouth: Radii & { cx: number; cy: number };
  slots: Record<OutfitSlot, string>;
}

export interface EyeMotion {
  pupilX: SharedValue<number>;
  pupilY: SharedValue<number>;
  openness: SharedValue<number>;
  gladness: SharedValue<number>;
}

export interface MascotOptions {
  shape?: MascotShape;
  color?: string;
  mood: MascotMood;
  wearing?: string | null;
  size: number;
}
