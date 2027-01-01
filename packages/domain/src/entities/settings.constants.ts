import { type MascotShape, type Settings } from './entities.types';

export const SETTINGS_ID = 'settings';

export const DEFAULT_MORNING_AT = 480;

export const DEFAULT_EVENING_AT = 1260;

export const DEFAULT_SETTINGS: Settings = {
  id: SETTINGS_ID,
  createdAt: '2027-01-14T08:00:00.000Z',
  updatedAt: '2027-01-14T08:00:00.000Z',
  deletedAt: null,
  themeMode: 'light',
  mascot: 'rocky',
  mascotColor: null,
  mascotName: '',
  userName: '',
  email: '',
  avatarUri: null,
  morningAt: DEFAULT_MORNING_AT,
  eveningAt: DEFAULT_EVENING_AT,
  faceLock: false,
  onboardedAt: null,
  wearing: null,
};

export const MASCOT_SHAPES: readonly MascotShape[] = ['rocky', 'tide', 'ember', 'bloom'];

export const MASCOT_SHAPE_NAMES: Record<MascotShape, string> = { rocky: 'Rocky', tide: 'Tide', ember: 'Ember', bloom: 'Bloom' };
