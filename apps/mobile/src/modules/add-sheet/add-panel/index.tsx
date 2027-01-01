import { BottomSheet } from '@/components/bottom-sheet';
import { type AddSheetRequest } from '@/stores/add-sheet-store/add-sheet-store.types';
import { AddForm } from '../add-form';
import { VoiceRecorder } from '../voice-recorder';
import { useAddPanel } from './use-add-panel';

interface Props {
  request: AddSheetRequest;
}

export const AddPanel = ({ request }: Props) => {
  const { isListening, close, startListening, stopListening, keepVoice } = useAddPanel({ request });

  return (
    <BottomSheet label="Add" isOpen onClose={close}>
      {isListening ? <VoiceRecorder onDone={keepVoice} onStop={stopListening} /> : <AddForm date={request.date} onClose={close} onTalk={startListening} />}
    </BottomSheet>
  );
};
