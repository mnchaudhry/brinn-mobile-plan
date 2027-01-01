import { type Attachment, type Horizon } from '@brinn/domain/entities/entities.types';
import { SAMPLE_VOICE } from '@/hooks/use-voice-player/voice-player.constants';

export const HORIZONS: readonly { value: Horizon; title: string }[] = [
  { value: 'week', title: 'This week' },
  { value: 'month', title: 'This month' },
  { value: 'year', title: 'This year' },
];

export const VOICE: Attachment = { id: 'voice', kind: 'voice', uri: SAMPLE_VOICE, name: 'Voice note', meta: 42 };
