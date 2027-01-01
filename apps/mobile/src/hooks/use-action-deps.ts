import { useDataContext } from './use-data-context';

export const useActionDeps = () => useDataContext().deps;
