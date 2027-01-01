import { BackHeader } from '@/components/back-header';
import { Screen } from '@/components/screen';
import { DayActions } from '../day-actions';
import { DayEditor } from '../day-editor';
import { DeleteDaySheet } from '../delete-day-sheet';
import { FutureDay } from '../future-day';
import { LockedDay } from '../locked-day';
import { NeighbourDays } from '../neighbour-days';
import { PastDay } from '../past-day';
import { WrittenDay } from '../written-day';
import { useDayPage } from './use-day-page';

interface Props {
  date: string;
}

export const DayPage = ({ date }: Props) => {
  const { entry, view, draft, change, startEditing, stopEditing, save, reveal, changeLock, lockError, deletion } = useDayPage({ date });

  return (
    <Screen
      header={
        <BackHeader>
          {entry ? (
            <DayActions
              date={date}
              isLocked={entry.locked}
              isHidden={view === 'locked'}
              isEditing={draft !== null}
              canSave={draft !== null && draft.body.trim().length + entry.attachments.length > 0}
              onEdit={startEditing}
              onCancel={stopEditing}
              onSave={save}
              onLock={changeLock}
              onDelete={deletion.ask}
            />
          ) : null}
        </BackHeader>
      }
    >
      {view === 'written' && entry && !draft ? <WrittenDay entry={entry} error={lockError} /> : null}
      {view === 'written' && entry && draft ? <DayEditor entry={entry} draft={draft} onChange={change} /> : null}
      {view === 'locked' ? <LockedDay date={date} onUnlock={reveal} /> : null}
      {view === 'past' ? <PastDay date={date} /> : null}
      {view === 'future' ? <FutureDay date={date} /> : null}
      {view === 'future' || draft ? null : <NeighbourDays date={date} />}
      <DeleteDaySheet date={date} step={deletion.step} onConfirm={deletion.confirm} onCancel={deletion.close} onUndo={deletion.undo} onLeave={deletion.leave} />
    </Screen>
  );
};
