import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { AppState } from 'react-native';
import { deleteEntry, lockEntry, restoreEntry, unlockEntry, updateEntry } from '@brinn/domain/actions/entries';
import { getEntryTitle, isWritten } from '@brinn/domain/rules/entries/index';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useEntries } from '@/hooks/use-entries';
import { useToday } from '@/hooks/use-today';
import { hasPhoneLock } from '@/lib/authenticate';
import { type DayDraft } from '../day.types';
import { type DayView, type DeleteStep } from './day-page.types';

export const useDayPage = ({ date }: { date: string }) => {
  const router = useRouter();
  const deps = useActionDeps();
  const { today } = useToday();
  const entry = useEntries().find((item) => item.date === date && isWritten(item)) ?? null;
  const [isRevealed, setIsRevealed] = useState(false);
  const [draft, setDraft] = useState<DayDraft | null>(null);
  const [lockError, setLockError] = useState('');
  const [deleting, setDeleting] = useState<DeleteStep>('closed');
  const [deletedId, setDeletedId] = useState<string | null>(null);
  const emptyView: DayView = date > today ? 'future' : 'past';
  const writtenView: DayView = entry?.locked && !isRevealed ? 'locked' : 'written';

  const hide = useCallback(() => {
    setIsRevealed(false);
    setDraft(null);
  }, []);

  useFocusEffect(useCallback(() => hide, [hide]));

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background' && entry?.locked) hide();
    });
    return () => subscription.remove();
  }, [entry?.locked, hide]);

  const save = async () => {
    if (!entry || !draft) return;
    const result = await updateEntry({ id: entry.id, title: draft.title.trim(), body: draft.body.trim() }, deps);
    if (result.ok) setDraft(null);
  };

  const changeLock = async () => {
    if (!entry) return;
    setLockError('');
    if (entry.locked) {
      await unlockEntry({ id: entry.id }, deps);
      return;
    }
    if (await hasPhoneLock()) await lockEntry({ id: entry.id }, deps);
    else setLockError('Set a passcode on your phone first. It is what opens a locked page.');
  };

  const confirmDelete = async () => {
    if (!entry) return;
    setDeletedId(entry.id);
    await deleteEntry({ id: entry.id }, deps);
    setDeleting('deleted');
  };

  const undoDelete = async () => {
    if (deletedId) await restoreEntry({ id: deletedId }, deps);
    setDeleting('closed');
  };

  return {
    entry,
    view: entry ? writtenView : emptyView,
    draft,
    lockError,
    change: (changes: Partial<DayDraft>) => setDraft((current) => (current ? { ...current, ...changes } : null)),
    startEditing: () => entry && setDraft({ title: getEntryTitle(entry), body: entry.body }),
    stopEditing: () => setDraft(null),
    save: () => void save(),
    reveal: () => setIsRevealed(true),
    changeLock: () => void changeLock(),
    deletion: {
      step: deleting,
      ask: () => setDeleting('asking'),
      close: () => setDeleting('closed'),
      confirm: () => void confirmDelete(),
      undo: () => void undoDelete(),
      leave: () => {
        setDeleting('closed');
        router.navigate('/journal');
      },
    },
  };
};
