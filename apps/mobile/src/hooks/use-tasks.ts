import { useDataStore } from '@/stores/data-store';

export const useTasks = () => useDataStore((state) => state.tasks);
