import { useState } from 'react';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useStyles } from '@/theme/use-styles';
import { createDayActionsStyles } from './day-actions.styles';

export const useDayActions = ({ date }: { date: string }) => {
  const { styles } = useStyles(createDayActionsStyles);
  const openSheet = useAddSheetStore((state) => state.openSheet);
  const [isOpen, setIsOpen] = useState(false);

  const choose = (action: () => void) => {
    setIsOpen(false);
    action();
  };

  return { styles, isOpen, openMenu: () => setIsOpen(true), closeMenu: () => setIsOpen(false), addMore: () => openSheet({ date }), choose };
};
