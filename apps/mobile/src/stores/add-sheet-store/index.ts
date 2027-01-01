import { create } from 'zustand';
import { EMPTY_DRAFT } from './add-sheet-store.constants';
import { type AddSheetState } from './add-sheet-store.types';

export const useAddSheetStore = create<AddSheetState>((set) => ({
  request: null,
  draft: EMPTY_DRAFT,
  openSheet: (request = {}) => set({ request: { date: null, isListening: false, ...request } }),
  closeSheet: () => set({ request: null }),
  setText: (text) => set(({ draft }) => ({ draft: { ...draft, text } })),
  attach: (attachment) => set(({ draft }) => ({ draft: { ...draft, attachments: [...draft.attachments, attachment] } })),
  detach: (id) => set(({ draft }) => ({ draft: { ...draft, attachments: draft.attachments.filter((attachment) => attachment.id !== id) } })),
  clearDraft: () => set({ draft: EMPTY_DRAFT }),
}));
