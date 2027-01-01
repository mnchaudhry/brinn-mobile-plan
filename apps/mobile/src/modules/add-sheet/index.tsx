import { useAddSheetStore } from '@/stores/add-sheet-store';
import { AddPanel } from './add-panel';

export const AddSheet = () => {
  const request = useAddSheetStore((state) => state.request);

  return request ? <AddPanel request={request} /> : null;
};
