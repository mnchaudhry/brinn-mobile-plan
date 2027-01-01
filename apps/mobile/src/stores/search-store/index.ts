import { create } from 'zustand';
import { MAX_RECENT } from './search-store.constants';
import { type SearchState } from './search-store.types';

export const useSearchStore = create<SearchState>((set) => ({
  recent: [],
  setRecent: (recent) => set({ recent }),
  remember: (query) => set(({ recent }) => ({ recent: [query, ...recent.filter((word) => word.toLowerCase() !== query.toLowerCase())].slice(0, MAX_RECENT) })),
  forget: () => set({ recent: [] }),
}));
