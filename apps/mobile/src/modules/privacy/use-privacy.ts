import { useEffect, useState } from 'react';
import { deleteEverything, exportData } from '@brinn/domain/actions/data';
import { useDataContext } from '@/hooks/use-data-context';
import { useEntries } from '@/hooks/use-entries';
import { useStartOverAt } from '@/hooks/use-start-over-at';
import { authenticate, hasPhoneLock } from '@/lib/authenticate';
import { deleteExport, shareExport } from '@/lib/export-file';
import { deleteKeptFiles } from '@/lib/files';
import { cancelAllReminders } from '@/lib/notifications';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { EXPORT_NOTES } from './privacy.constants';

export const usePrivacy = () => {
  const { startOverAt } = useStartOverAt();
  const { deps, reseed } = useDataContext();
  const hasLockedPages = useEntries().some(({ locked }) => locked);
  const [canLock, setCanLock] = useState(false);
  const [exportNote, setExportNote] = useState(EXPORT_NOTES.idle);
  const [isAsking, setIsAsking] = useState(false);

  const share = async () => {
    setExportNote(EXPORT_NOTES.working);
    const includeLocked = !hasLockedPages || (await authenticate('Include your locked pages')) === 'passed';
    const result = await exportData({ includeLocked }, deps);
    const isShared = result.ok && (await shareExport(JSON.stringify(result.value, null, 2)));
    if (!isShared) return EXPORT_NOTES.failed;
    return includeLocked ? EXPORT_NOTES.done : EXPORT_NOTES.hidden;
  };

  const download = async () => {
    if (exportNote === EXPORT_NOTES.working) return;
    setExportNote(await share().catch(() => EXPORT_NOTES.failed));
  };

  const removeAll = async () => {
    setIsAsking(false);
    await deleteEverything({}, deps);
    await cancelAllReminders();
    deleteKeptFiles();
    deleteExport();
    useAddSheetStore.getState().clearDraft();
    await reseed('empty');
    startOverAt('/start');
  };

  useEffect(() => {
    void hasPhoneLock().then(setCanLock);
  }, []);

  return { canLock, exportNote, download: () => void download(), deletion: { isAsking, ask: () => setIsAsking(true), cancel: () => setIsAsking(false), confirm: () => void removeAll() } };
};
