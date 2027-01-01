import { useDataStore } from '@/stores/data-store';

export const usePeople = () => useDataStore((state) => state.people);
