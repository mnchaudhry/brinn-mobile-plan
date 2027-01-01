import { isWritten, sortNewestFirst } from '@brinn/domain/rules/entries/index';
import { useEntries } from '@/hooks/use-entries';
import { useAddSheetStore } from '@/stores/add-sheet-store';

export const useJournal = () => {
  const entries = useEntries();
  const openSheet = useAddSheetStore((state) => state.openSheet);

  return { memories: sortNewestFirst(entries.filter(isWritten)), write: () => openSheet() };
};
