import { type OutfitSlot } from '@brinn/domain/entities/entities.types';
import { type VectorShape } from '../../vector/vector.types';

export interface Outfit {
  slot: OutfitSlot;
  shapes: readonly VectorShape[];
  crop?: string;
}
