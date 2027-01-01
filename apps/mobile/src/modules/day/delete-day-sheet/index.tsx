import { formatLongDay } from '@brinn/domain/rules/dates';
import { ConfirmSheet } from '@/components/confirm-sheet';
import { type DeleteStep } from '../day-page/day-page.types';

interface Props {
  date: string;
  step: DeleteStep;
  onConfirm: () => void;
  onCancel: () => void;
  onUndo: () => void;
  onLeave: () => void;
}

export const DeleteDaySheet = ({ date, step, onConfirm, onCancel, onUndo, onLeave }: Props) => {
  const day = formatLongDay(date);

  return step === 'deleted' ? (
    <ConfirmSheet
      key="deleted"
      isOpen
      isDanger={false}
      title={`${day} is deleted`}
      note="It’s gone from your journal."
      confirmTitle="Back to Journal"
      cancelTitle="Undo"
      onConfirm={onLeave}
      onCancel={onUndo}
      onClose={onLeave}
    />
  ) : (
    <ConfirmSheet
      key="asking"
      isOpen={step === 'asking'}
      title={`Delete ${day}?`}
      note="Everything on this page goes. What I learned from it stays, unless you remove it from What I know about you."
      confirmTitle="Delete this day"
      cancelTitle="Keep it"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
};
