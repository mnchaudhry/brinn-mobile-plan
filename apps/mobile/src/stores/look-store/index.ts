import { create } from 'zustand';
import { type LookState } from './look-store.types';

export const useLookStore = create<LookState>((set) => ({
  preview: null,
  setPreview: (preview) => set({ preview }),
}));
