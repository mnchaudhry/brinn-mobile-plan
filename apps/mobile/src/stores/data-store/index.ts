import { create } from 'zustand';
import { DEFAULT_SETTINGS } from '@brinn/domain/entities/settings.constants';
import { type DataState } from './data-store.types';

export const useDataStore = create<DataState>((set) => ({
  tasks: [],
  goals: [],
  plans: [],
  entries: [],
  people: [],
  achievements: [],
  settings: DEFAULT_SETTINGS,
  isLoaded: false,
  setSnapshot: (snapshot) => set(snapshot),
  markLoaded: () => set({ isLoaded: true }),
}));
