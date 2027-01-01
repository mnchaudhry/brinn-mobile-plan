import { type AccentColors, type BaseColors, type ColorName } from './colors.types';

export const LIGHT_COLORS: BaseColors = {
  page: '#F7F7F2',
  surface: '#FFFFFF',
  ink: '#0A0A0A',
  onInk: '#FFFFFF',
  muted: '#5D5D5B',
  line: '#DCDBD6',
  lineStrong: '#8F8E86',
  disabled: '#77766F',
  soft1: '#EFF0E7',
  soft2: '#E2E4D8',
  soft3: '#ECE9DD',
  peach: '#FBE8D6',
  pink: '#FBE4EC',
  yellow: '#FBEBC8',
  teal: '#DDEEEC',
  violet: '#E8E1F4',
  blue: '#D8E0EA',
  pinkInk: '#B0406B',
  violetInk: '#7C62B8',
  blueInk: '#5A7090',
  amber: '#E3A33A',
  danger: '#A8261C',
  overlay: 'rgba(10,10,10,.42)',
  hairline: 'rgba(10,10,10,.16)',
  waveform: '#A9ABA0',
  dim: '#706F68',
  faint: '#B9B8B0',
  calm: '#DCECE0',
  calmInk: '#49A45A',
};

export const DARK_COLORS: BaseColors = {
  page: '#121211',
  surface: '#1E1E1C',
  ink: '#F3F2ED',
  onInk: '#121211',
  muted: '#A9A8A1',
  line: '#353531',
  lineStrong: '#85847C',
  disabled: '#66655E',
  soft1: '#262623',
  soft2: '#373732',
  soft3: '#2B2A24',
  peach: '#3B2A1B',
  pink: '#3D222C',
  yellow: '#3A3018',
  teal: '#1A3331',
  violet: '#2D263C',
  blue: '#212C39',
  pinkInk: '#F09BBA',
  violetInk: '#BBA8EC',
  blueInk: '#A6BBD6',
  amber: '#EDB552',
  danger: '#F4938A',
  overlay: 'rgba(0,0,0,.66)',
  hairline: 'rgba(255,255,255,.2)',
  waveform: '#6A6A63',
  dim: '#85847D',
  faint: '#5A5953',
  calm: '#263E2B',
  calmInk: '#49A45A',
};

export const DEFAULT_LIGHT_ACCENT: AccentColors = {
  accent: '#49A45A',
  accentSoft: '#DCECE0',
  onAccent: '#0A0A0A',
  accentStroke: '#49A45A',
  accentDeep: '#2F7A3F',
  wash0: '#ECF5EE',
  wash1: '#E8F2EA',
  wash2: '#DCECE0',
};

export const CSS_COLOR_NAMES: Record<ColorName, string> = {
  page: '--pg',
  surface: '--sf',
  ink: '--ink',
  onInk: '--on',
  muted: '--mu',
  line: '--ln',
  lineStrong: '--ln2',
  disabled: '--off',
  soft1: '--s1',
  soft2: '--s2',
  soft3: '--s3',
  peach: '--pe',
  pink: '--pk',
  yellow: '--ye',
  teal: '--te',
  violet: '--vi',
  blue: '--bl',
  pinkInk: '--pki',
  violetInk: '--vii',
  blueInk: '--bli',
  amber: '--am',
  danger: '--rd',
  overlay: '--ov',
  hairline: '--hl',
  waveform: '--wf',
  dim: '--dim',
  faint: '--b9',
  calm: '--cg',
  calmInk: '--cgs',
  accent: '--ac',
  accentSoft: '--mbl',
  onAccent: '--onac',
  accentStroke: '--acs',
  accentDeep: '--acd',
  wash0: '--at0',
  wash1: '--at1',
  wash2: '--at2',
};

export const DEFAULT_MASCOT_COLOR = '#49A45A';

export const MASCOT_COLORS: readonly string[] = [DEFAULT_MASCOT_COLOR, '#34A49C', '#4C86E0', '#8B6FD6', '#E980A5', '#E87630', '#F2BC28'];

export const MASCOT_FACE = { eye: '#F2F1EE', pupil: '#0C0E0D' };

export const PHOTO_TILE = { base: '#6B4A32', ink: '#FFFFFF', shade: '#0A0A0A' };

export const MASCOT_COLOR_NAMES: Readonly<Record<string, string>> = {
  '#49A45A': 'Green',
  '#34A49C': 'Teal',
  '#4C86E0': 'Blue',
  '#8B6FD6': 'Violet',
  '#E980A5': 'Pink',
  '#E87630': 'Orange',
  '#F2BC28': 'Yellow',
};

export const RAINBOW_STOPS: readonly string[] = ['#F25C54', '#F2BC28', '#49A45A', '#34A49C', '#4C86E0', '#8B6FD6', '#E980A5', '#F25C54'];

export const MASCOT_SHAPE_COLORS = { rocky: DEFAULT_MASCOT_COLOR, tide: '#34A49C', ember: '#E87630', bloom: '#E980A5' };

export const SWITCH_KNOB = '#FFFFFF';
