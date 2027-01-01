export interface AddSheetRequest {
  date: string | null;
  text: string;
  isListening: boolean;
}

export interface AddSheetState {
  request: AddSheetRequest | null;
  openSheet: (request?: Partial<AddSheetRequest>) => void;
  closeSheet: () => void;
}
