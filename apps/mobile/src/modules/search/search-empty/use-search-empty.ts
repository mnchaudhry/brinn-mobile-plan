import { usePeople } from '@/hooks/use-people';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useSearchStore } from '@/stores/search-store';
import { useStyles } from '@/theme/use-styles';
import { createSearchEmptyStyles } from './search-empty.styles';

export const useSearchEmpty = ({ word }: { word: string }) => {
  const { styles } = useStyles(createSearchEmptyStyles);
  const openSheet = useAddSheetStore((state) => state.openSheet);
  const setText = useAddSheetStore((state) => state.setText);
  const names = usePeople().map(({ name }) => name);
  const recent = useSearchStore((state) => state.recent);
  const words = recent.filter((item) => !names.some((name) => name.toLowerCase() === item.toLowerCase()));

  const add = () => {
    setText(word);
    openSheet();
  };

  return { styles, known: [...names.slice(0, 2), ...words.slice(0, 2)], add };
};
