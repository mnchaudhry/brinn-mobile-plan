import { Button } from '@/components/button';
import { CheckRow } from '@/components/check-row';
import { ChipRow } from '@/components/chip-row';
import { ConfirmSheet } from '@/components/confirm-sheet';
import { EmptyState } from '@/components/empty-state';
import { FileChip } from '@/components/file-chip';
import { ListRow } from '@/components/list-row';
import { MascotBadge } from '@/components/mascot-badge';
import { PersonBadge } from '@/components/person-badge';
import { PhotoThumb } from '@/components/photo-thumb';
import { ProgressDots } from '@/components/progress-dots';
import { ProgressRing } from '@/components/progress-ring';
import { Switch } from '@/components/switch';
import { TextArea } from '@/components/text-area';
import { TextField } from '@/components/text-field';
import { VoiceNotePlayer } from '@/components/voice-note-player';
import { HORIZONS, VOICE } from './gallery-controls.constants';
import { useGalleryControls } from './use-gallery-controls';

export const GalleryControls = () => {
  const { isOn, isOpen, horizon, setHorizon, toggle, toggleSheet } = useGalleryControls();

  return (
    <>
      <Switch label="Switch" isOn={isOn} onToggle={toggle} />
      <ChipRow label="By when" options={HORIZONS} value={horizon} onChange={setHorizon} />
      <TextField label="Field" placeholder="A field" />
      <TextArea label="Area" placeholder="A longer field" />
      <CheckRow title="A task" note="Any time" isDone={isOn} onToggle={toggle} />
      <ListRow title="A row" note="With a note" leading={<PersonBadge name="Mum" color="pink" />} onPress={toggle} />
      <ProgressDots now={4} of={7} />
      <ProgressRing now={7} of={10} />
      <MascotBadge />
      <VoiceNotePlayer note={VOICE} />
      <FileChip name="Booking.pdf" note="2 pages" onRemove={toggle} />
      <PhotoThumb uri="sample:jasmine" onRemove={toggle} />
      <EmptyState text="Nothing here yet." action="Add something" onAction={toggle} />
      <Button title="Open a sheet" onPress={toggleSheet} />
      <ConfirmSheet isOpen={isOpen} title="A question" note="It explains itself here." confirmTitle="Do it" cancelTitle="Keep it" onConfirm={toggleSheet} onCancel={toggleSheet} />
    </>
  );
};
