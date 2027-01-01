import { type PersonGroup } from '../../entities/entities.types';
import { type TouchKind } from './people.types';

export const GROUP_NAMES: Record<PersonGroup, string> = { family: 'Family', work: 'Work', friend: 'Friend', other: 'Other' };

export const QUIET_WEEKS = 3;

export const SOON_DAYS = 7;

export const TOUCH_ORDER: readonly TouchKind[] = ['meeting', 'birthday', 'recent', 'quiet', 'new'];
