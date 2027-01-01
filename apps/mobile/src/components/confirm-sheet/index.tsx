import { AppText } from '../app-text';
import { BottomSheet } from '../bottom-sheet';
import { Button } from '../button';
import { CONFIRM_SHEET_STYLES } from './confirm-sheet.constants';

interface Props {
  isOpen: boolean;
  title: string;
  note: string;
  confirmTitle: string;
  cancelTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
  onClose?: () => void;
  isDanger?: boolean;
}

export const ConfirmSheet = ({ isOpen, title, note, confirmTitle, cancelTitle, onConfirm, onCancel, onClose = onCancel, isDanger = true }: Props) => (
  <BottomSheet label={title} isOpen={isOpen} onClose={onClose}>
    <AppText variant="titleSmall" isHeading>
      {title}
    </AppText>
    <AppText color="muted" style={CONFIRM_SHEET_STYLES.note}>
      {note}
    </AppText>
    <Button title={confirmTitle} variant={isDanger ? 'danger' : 'primary'} onPress={onConfirm} />
    <Button title={cancelTitle} variant="secondary" onPress={onCancel} style={CONFIRM_SHEET_STYLES.cancel} />
  </BottomSheet>
);
