import { AppText } from '@/components/app-text';
import { ChipRow } from '@/components/chip-row';
import { DUE_OPTIONS, KIND_OPTIONS, REPEAT_OPTIONS } from '../task.constants';
import { type TaskDraft } from '../use-task-draft';
import { ReminderDetail } from './reminder-detail';
import { TASK_OPTIONS_STYLES } from './task-options.constants';

interface Props {
  draft: TaskDraft;
}

export const TaskOptions = ({ draft }: Props) => (
  <>
    <AppText variant="buttonSmall" style={TASK_OPTIONS_STYLES.label}>
      When
    </AppText>
    <ChipRow label="When" options={DUE_OPTIONS} value={draft.dueChoice} onChange={draft.pickDue} />
    <AppText variant="buttonSmall" style={TASK_OPTIONS_STYLES.label}>
      Remind me by
    </AppText>
    <ChipRow label="Remind me by" options={KIND_OPTIONS} value={draft.reminder?.kind ?? null} onChange={draft.pickKind} />
    {draft.reminder ? (
      <>
        <ReminderDetail reminder={draft.reminder} onChange={draft.changeReminder} />
        <AppText variant="buttonSmall" style={TASK_OPTIONS_STYLES.label}>
          How often
        </AppText>
        <ChipRow label="How often" options={REPEAT_OPTIONS} value={draft.reminder.repeat} onChange={(repeat) => draft.changeReminder({ repeat })} />
      </>
    ) : null}
  </>
);
