import { type Attachment } from '@brinn/domain/entities/entities.types';

export interface AddSheetRequest {
  date: string | null;
  isListening: boolean;
}

export interface EntryDraft {
  text: string;
  attachments: readonly Attachment[];
}

export interface AddSheetState {
  request: AddSheetRequest | null;
  draft: EntryDraft;
  openSheet: (request?: Partial<AddSheetRequest>) => void;
  closeSheet: () => void;
  setText: (text: string) => void;
  attach: (attachment: Attachment) => void;
  detach: (id: string) => void;
  clearDraft: () => void;
}
