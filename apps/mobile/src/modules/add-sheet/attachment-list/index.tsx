import { View } from 'react-native';
import { type Attachment } from '@brinn/domain/entities/entities.types';
import { FileChip } from '@/components/file-chip';
import { PhotoThumb } from '@/components/photo-thumb';
import { formatFileSize } from '@/lib/files/format-file-size';
import { VoiceDraft } from '../voice-draft';
import { ATTACHMENT_LIST_STYLES } from './attachment-list.constants';

interface Props {
  attachments: readonly Attachment[];
  onRemove: (id: string) => void;
}

export const AttachmentList = ({ attachments, onRemove }: Props) => {
  const voice = attachments.find(({ kind }) => kind === 'voice');
  const others = attachments.filter(({ kind }) => kind !== 'voice');

  return (
    <>
      {others.length > 0 ? (
        <View style={ATTACHMENT_LIST_STYLES.row}>
          {others.map(({ id, kind, uri, name, meta }) =>
            kind === 'photo' ? <PhotoThumb key={id} uri={uri} onRemove={() => onRemove(id)} /> : <FileChip key={id} name={name} note={formatFileSize(meta)} onRemove={() => onRemove(id)} />,
          )}
        </View>
      ) : null}
      {voice ? <VoiceDraft key={voice.id} note={voice} onRemove={onRemove} /> : null}
    </>
  );
};
