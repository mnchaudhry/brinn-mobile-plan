import { useState } from 'react';
import { smile } from '@/lib/gaze';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useStyles } from '@/theme/use-styles';
import { createAddBoxStyles } from './add-box.styles';

export const useAddBox = ({ onAdd }: { onAdd: (title: string) => void }) => {
  const { styles } = useStyles(createAddBoxStyles);
  const openSheet = useAddSheetStore((state) => state.openSheet);
  const [text, setText] = useState('');
  const hasText = text.trim().length > 0;

  const add = () => {
    if (!hasText) return;
    onAdd(text);
    setText('');
    smile();
  };

  return { styles, text, hasText, setText, add, talk: () => openSheet({ isListening: true }) };
};
