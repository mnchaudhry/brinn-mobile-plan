import { useState } from 'react';
import { keepFile } from '@/lib/files';
import { createId } from '@/lib/ids/create-id';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { type AddSheetRequest } from '@/stores/add-sheet-store/add-sheet-store.types';

export const useAddPanel = ({ request }: { request: AddSheetRequest }) => {
  const { draft, closeSheet, attach, detach } = useAddSheetStore();
  const [isListening, setIsListening] = useState(request.isListening);

  const keepVoice = (uri: string, seconds: number) => {
    const id = createId();
    draft.attachments.filter(({ kind }) => kind === 'voice').forEach((voice) => detach(voice.id));
    attach({ id, kind: 'voice', uri: keepFile(uri, id), name: 'Voice note', meta: seconds });
    setIsListening(false);
  };

  return { isListening, close: closeSheet, startListening: () => setIsListening(true), stopListening: () => setIsListening(false), keepVoice };
};
