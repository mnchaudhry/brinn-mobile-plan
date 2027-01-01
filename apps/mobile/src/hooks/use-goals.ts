import { useDataStore } from '@/stores/data-store';

export const useGoals = () => useDataStore((state) => state.goals);
