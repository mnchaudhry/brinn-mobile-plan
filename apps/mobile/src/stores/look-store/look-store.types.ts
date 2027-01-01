import { type MascotShape } from '@brinn/domain/entities/entities.types';

export interface Look {
  shape: MascotShape;
  color: string;
}

export interface LookState {
  preview: Look | null;
  setPreview: (preview: Look | null) => void;
}
