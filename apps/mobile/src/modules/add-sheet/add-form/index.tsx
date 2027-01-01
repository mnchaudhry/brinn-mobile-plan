import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { SheetHeader } from '@/components/sheet-header';
import { TextArea } from '@/components/text-area';
import { AddTile } from '../add-tile';
import { AttachmentList } from '../attachment-list';
import { useAddForm } from './use-add-form';

interface Props {
  date: string | null;
  onClose: () => void;
  onTalk: () => void;
}

export const AddForm = ({ date, onClose, onTalk }: Props) => {
  const { styles, draft, title, isPlan, pageNote, hasContent, setText, detach, addPhoto, addFile, startTask, save } = useAddForm({ date });

  return (
    <>
      <SheetHeader title={title} onClose={onClose} />
      <View style={styles.box}>
        <TextArea label="Write something" placeholder="Write something" isBare value={draft.text} onChangeText={setText} minHeight={draft.attachments.length > 0 ? 48 : 120} style={styles.words} />
        {isPlan ? null : <AttachmentList attachments={draft.attachments} onRemove={detach} />}
        {hasContent ? (
          <View style={styles.saveRow}>
            <AppText variant="note" color="muted" style={styles.pageNote}>
              {pageNote}
            </AppText>
            <PressableScale label="Save" onPress={save} hitSlop={2} style={styles.save}>
              <AppText variant="buttonBold" color="onAccent">
                Save
              </AppText>
            </PressableScale>
          </View>
        ) : null}
      </View>
      {isPlan ? null : (
        <View style={styles.tiles}>
          <AddTile title="Talk" icon="microphone" background="accent" color="onAccent" onPress={onTalk} />
          <AddTile title="Photo" icon="photo" background="peach" onPress={addPhoto} />
          <AddTile title="File" icon="clip" background="soft2" onPress={addFile} />
          <AddTile title="Task" icon="checkTall" background="yellow" onPress={startTask} />
        </View>
      )}
    </>
  );
};
