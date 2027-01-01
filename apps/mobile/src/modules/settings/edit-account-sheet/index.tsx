import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SheetHeader } from '@/components/sheet-header';
import { TextField } from '@/components/text-field';
import { EDIT_ACCOUNT_SHEET_STYLES } from './edit-account-sheet.constants';
import { useEditAccountSheet } from './use-edit-account-sheet';

interface Props {
  onClose: () => void;
}

export const EditAccountSheet = ({ onClose }: Props) => {
  const { name, setName, email, setEmail, canSave, save } = useEditAccountSheet({ onClose });

  return (
    <BottomSheet isOpen label="About you" onClose={onClose}>
      <SheetHeader title="About you" onClose={onClose} />
      <AppText variant="buttonSmall" style={EDIT_ACCOUNT_SHEET_STYLES.label}>
        Name
      </AppText>
      <TextField label="Name" placeholder="Your name" value={name} onChangeText={setName} autoComplete="name" />
      <AppText variant="buttonSmall" style={EDIT_ACCOUNT_SHEET_STYLES.label}>
        Email
      </AppText>
      <TextField label="Email" placeholder="Your email" value={email} onChangeText={setEmail} autoComplete="email" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
      <Button title="Save" onPress={save} isDisabled={!canSave} style={EDIT_ACCOUNT_SHEET_STYLES.save} />
    </BottomSheet>
  );
};
