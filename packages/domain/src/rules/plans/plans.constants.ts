import { type Reminder } from '../../entities/entities.types';

export const REPEAT_TEXT: Record<Reminder['repeat'], string> = { once: '', weekly: ', every week', monthly: ', every month' };
