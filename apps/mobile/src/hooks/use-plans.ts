import { useDataStore } from '@/stores/data-store';

export const usePlans = () => useDataStore((state) => state.plans);
