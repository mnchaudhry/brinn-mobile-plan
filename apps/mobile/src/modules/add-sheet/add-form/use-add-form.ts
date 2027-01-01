import { getDocumentAsync } from 'expo-document-picker';
import { useRouter } from 'expo-router';
import { writeEntry } from '@brinn/domain/actions/entries';
import { createPlan } from '@brinn/domain/actions/plans';
import { formatDayMonth, formatLongDay } from '@brinn/domain/rules/dates';
import { useActionDeps } from '@/hooks/use-action-deps';
import { usePickPhoto } from '@/hooks/use-pick-photo';
import { useToday } from '@/hooks/use-today';
import { keepFile } from '@/lib/files';
import { smile } from '@/lib/gaze';
import { createId } from '@/lib/ids/create-id';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useStyles } from '@/theme/use-styles';
import { createAddFormStyles } from './add-form.styles';

export const useAddForm = ({ date }: { date: string | null }) => {
  const router = useRouter();
  const deps = useActionDeps();
  const { today } = useToday();
  const { styles } = useStyles(createAddFormStyles);
  const { pickPhoto } = usePickPhoto();
  const { draft, setText, attach, detach, clearDraft, closeSheet } = useAddSheetStore();
  const day = date ?? today;
  const isPlan = day > today;
  const ownPage = day === today ? 'Goes on today’s page' : `Goes on the page for ${formatDayMonth(day)}`;
  const hasText = draft.text.trim().length > 0;

  const addPhoto = async () => {
    const photo = await pickPhoto();
    if (photo) attach({ ...photo, kind: 'photo', meta: null });
  };

  const addFile = async () => {
    const result = await getDocumentAsync();
    const asset = result.canceled ? undefined : result.assets[0];
    if (!asset) return;
    const id = createId();
    attach({ id, kind: 'file', uri: keepFile(asset.uri, id), name: asset.name, meta: asset.size ?? null });
  };

  const startTask = () => {
    closeSheet();
    router.push('/task/new');
  };

  const save = async () => {
    const result = isPlan ? await createPlan({ title: draft.text, date: day }, deps) : await writeEntry({ date: day, body: draft.text, attachments: [...draft.attachments] }, deps);
    if (!result.ok) return;
    smile();
    clearDraft();
    closeSheet();
  };

  return {
    styles,
    draft,
    isPlan,
    title: isPlan ? 'Add a plan' : 'What’s on your mind?',
    pageNote: isPlan ? `For ${formatLongDay(day)}` : ownPage,
    hasContent: hasText || (!isPlan && draft.attachments.length > 0),
    setText,
    detach,
    addPhoto: () => void addPhoto(),
    addFile: () => void addFile(),
    startTask,
    save: () => void save(),
  };
};
