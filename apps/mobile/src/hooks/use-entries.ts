import { useDataStore } from '@/stores/data-store';

export const useEntries = () => useDataStore((state) => state.entries);
