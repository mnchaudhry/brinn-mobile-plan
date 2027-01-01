import { type Attachment, type AttachmentKind, type Entry } from '@brinn/domain/entities/entities.types';
import { formatLongDay, isoToMinutes } from '@brinn/domain/rules/dates';
import { getEntryTitle } from '@brinn/domain/rules/entries/index';
import { formatMinutesWithPeriod } from '@brinn/domain/rules/times/index';
import { formatFileSize } from '@/lib/files/format-file-size';

export const useWrittenDay = ({ entry }: { entry: Entry }) => {
  const pick = (kind: AttachmentKind): Attachment[] => entry.attachments.filter((attachment) => attachment.kind === kind);

  const voices = pick('voice');

  return {
    day: formatLongDay(entry.date),
    title: getEntryTitle(entry),
    source: `${voices.length > 0 ? 'You said' : 'You wrote'}, ${formatMinutesWithPeriod(isoToMinutes(entry.createdAt))}`,
    photos: pick('photo'),
    voices,
    files: pick('file').map(({ id, name, meta }) => ({ id, name, size: formatFileSize(meta) })),
  };
};
