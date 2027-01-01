import { create } from 'zustand';
import { type AddSheetState } from './add-sheet-store.types';

export const useAddSheetStore = create<AddSheetState>((set) => ({
  request: null,
  openSheet: (request = {}) => set({ request: { date: null, text: '', isListening: false, ...request } }),
  closeSheet: () => set({ request: null }),
}));
