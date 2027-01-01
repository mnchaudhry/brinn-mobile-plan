import { BackHeader } from '@/components/back-header';
import { ConfirmSheet } from '@/components/confirm-sheet';
import { IconCircle } from '@/components/icon-circle';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { LockRow } from './lock-row';
import { PRIVACY_STYLES } from './privacy.constants';
import { usePrivacy } from './use-privacy';

export const PrivacyScreen = () => {
  const { canLock, exportNote, download, deletion } = usePrivacy();

  return (
    <Screen hasBottomInset contentContainerStyle={PRIVACY_STYLES.content} header={<BackHeader title="Privacy and data" />}>
      {canLock ? <LockRow /> : null}
      <ListRow title="Download everything" note={exportNote} minHeight={67} leading={<IconCircle icon="download" />} onPress={download} />
      <ListRow title="Delete everything" note="Removes everything for good" minHeight={66} leading={<IconCircle icon="trash" />} onPress={deletion.ask} isLast />
      <ConfirmSheet
        isOpen={deletion.isAsking}
        title="Delete everything?"
        note="Your pages, plans, people, photos and settings go for good. This can’t be undone."
        confirmTitle="Delete everything"
        cancelTitle="Keep it all"
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
    </Screen>
  );
};
