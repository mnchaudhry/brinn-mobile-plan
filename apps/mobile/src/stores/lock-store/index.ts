import { create } from 'zustand';
import { type LockState } from './lock-store.types';

export const useLockStore = create<LockState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  shut: () => set({ isOpen: false }),
}));
