import { makeMutable } from 'react-native-reanimated';
import { type GazePoint } from './gaze.types';

export const gazePoint = makeMutable<GazePoint | null>(null);

export const restingPoint = makeMutable<GazePoint | null>(null);

export const smileCount = makeMutable(0);

export const lookAt = (x: number, y: number) => gazePoint.set({ x, y, id: (gazePoint.get()?.id ?? 0) + 1 });

export const restAt = (x: number, y: number) => restingPoint.set({ x, y, id: 0 });

export const clearRest = () => restingPoint.set(null);

export const smile = () => smileCount.set(smileCount.get() + 1);
