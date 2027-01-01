import { type Clock } from '@brinn/domain/actions/actions.types';
import { DEMO_MOMENT } from './clock.constants';

export const demoClock: Clock = { now: () => new Date(DEMO_MOMENT) };

export const getElapsedMs = () => performance.now();

export const getWallMs = () => Date.now();
