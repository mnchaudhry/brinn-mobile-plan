import { type Settings } from '@brinn/domain/entities/entities.types';
import { DEFAULT_SETTINGS } from '@brinn/domain/entities/settings.constants';

export const SAMPLE_SETTINGS: Settings = { ...DEFAULT_SETTINGS, userName: 'Zara', email: 'zara@example.com', avatarUri: 'sample:avatar' };
