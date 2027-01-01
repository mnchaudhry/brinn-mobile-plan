import { useSettings } from '@/hooks/use-settings';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useStyles } from '@/theme/use-styles';
import { createAddButtonStyles } from './add-button.styles';

export const useAddButton = () => {
  const { styles } = useStyles(createAddButtonStyles);
  const { mascotName } = useSettings();
  const openSheet = useAddSheetStore((state) => state.openSheet);

  return { styles, label: `Talk to ${mascotName}, or add something`, open: () => openSheet() };
};
