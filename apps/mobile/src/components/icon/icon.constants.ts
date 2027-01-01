import { type VectorShape } from '../vector/vector.types';
import { type IconName } from './icon.types';

export const ICON_VIEW_BOX = '0 0 24 24';

export const ICONS: Record<IconName, readonly VectorShape[]> = {
  sun: [
    { d: 'M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z', stroke: 'current', isRound: true },
  ],
  moon: [{ d: 'M18.5 14.5A7.5 7.5 0 119.5 5.5a6 6 0 009 9z', stroke: 'current', isRound: true }],
  close: [{ d: 'M6 6l12 12M18 6L6 18', stroke: 'current', isRound: true }],
  search: [{ d: 'M11 5a6 6 0 100 12 6 6 0 000-12zM15.5 15.5L20 20', stroke: 'current', isRound: true }],
  lock: [{ d: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 017 0v3', stroke: 'current', isRound: true }],
  cake: [{ d: 'M4 20h16M5 20v-7h14v7M12 13V9M12 5v.5', stroke: 'current', isRound: true }],
  check: [{ d: 'M5 12.5l4.5 4.5L19 7.5', stroke: 'current', isRound: true }],
  note: [{ d: 'M6 4.5h12v15H6zM9.5 9h5M9.5 12.5h5', stroke: 'current', isRound: true }],
  plus: [{ d: 'M12 5v14M5 12h14', stroke: 'current', isRound: true }],
  gift: [
    { d: 'M4.5 10h15v9.5h-15zM4 7h16v3H4zM12 7v12.5M12 7c-4 0-4.5-3.5-2.5-3.5S12 7 12 7s.5-3.5 2.5-3.5S16 7 12 7', stroke: 'current', isRound: true },
  ],
  chevron: [{ d: 'M9 5l7 7-7 7', stroke: 'current', isRound: true }],
  money: [{ d: 'M4 7h16v10H4zM12 9.7a2.3 2.3 0 100 4.6 2.3 2.3 0 000-4.6z', stroke: 'current', isRound: true }],
  todayActive: [
    { d: 'M7.6 12a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0z', fill: 'current', stroke: 'current', isRound: true },
    { d: 'M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.64 5.64l1.13 1.13M17.23 17.23l1.13 1.13M5.64 18.36l1.13-1.13M17.23 6.77l1.13-1.13', stroke: 'current', strokeWidth: 2.2, isRound: true },
  ],
  plans: [
    { d: 'M7.5 5.5h9a3.5 3.5 0 0 1 3.5 3.5v7.5a3.5 3.5 0 0 1 -3.5 3.5h-9a3.5 3.5 0 0 1 -3.5 -3.5v-7.5a3.5 3.5 0 0 1 3.5 -3.5z', stroke: 'current', isRound: true },
    { d: 'M4 10.5h16M8.5 3.5v3.5M15.5 3.5v3.5', stroke: 'current', isRound: true },
  ],
  plusBadge: [{ d: 'M12 5.5v13M5.5 12h13', stroke: 'current', isRound: true }],
  journal: [
    { d: 'M7.5 4h9A2.5 2.5 0 0119 6.5v11a2.5 2.5 0 01-2.5 2.5h-9A2.5 2.5 0 015 17.5v-11A2.5 2.5 0 017.5 4zM9 4v16M12.5 8.5h3', stroke: 'current', isRound: true },
  ],
  people: [
    { d: 'M5.8 8.2a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0z', stroke: 'current', isRound: true },
    { d: 'M3.2 19c.3-3.2 2.7-5.2 5.8-5.2s5.5 2 5.8 5.2M15.8 5.3a3 3 0 010 5.8M17.6 14.3c1.9.7 3 2.3 3.2 4.7', stroke: 'current', isRound: true },
  ],
  clip: [
    { d: 'M17.5 11l-6 6a4 4 0 01-5.7-5.7l6.5-6.5a2.7 2.7 0 013.8 3.8l-6.3 6.3a1.3 1.3 0 01-1.9-1.9l5.6-5.6', stroke: 'current', isRound: true },
  ],
  playSmall: [{ d: 'M8 5l11 7-11 7z', stroke: 'current', isRound: true }],
  microphone: [
    { d: 'M12 3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3v-5a3 3 0 0 1 3 -3z', stroke: 'current', isRound: true },
    { d: 'M5 11a7 7 0 0014 0M12 18v3', stroke: 'current', isRound: true },
  ],
  photo: [
    { d: 'M4 8h3l2-3h6l2 3h3v11H4z', stroke: 'current', isRound: true },
    { d: 'M8.5 13a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0z', stroke: 'current', isRound: true },
  ],
  checkTall: [{ d: 'M5 12.5l4.5 4.5L19 7', stroke: 'current', isRound: true }],
  group: [
    { d: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M16 11.5a2.5 2.5 0 100-5M17.5 14.5c2 .6 3 2.2 3 4.5', stroke: 'current', isRound: true },
  ],
  waiting: [
    { d: 'M17.5 11l-6 6a3.5 3.5 0 01-5-5l6.5-6.5a2.4 2.4 0 013.4 3.4L10 15.3a1.2 1.2 0 01-1.7-1.7l5.7-5.6', stroke: 'current', isRound: true },
  ],
  plusSmall: [{ d: 'M12 6v12M6 12h12', stroke: 'current', isRound: true }],
  mic: [
    { d: 'M12 4a2.5 2.5 0 00-2.5 2.5v5a2.5 2.5 0 005 0v-5A2.5 2.5 0 0012 4zM6.5 11.5a5.5 5.5 0 0011 0M12 17v3', stroke: 'current', isRound: true },
  ],
  today: [
    { d: 'M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z', stroke: 'current', isRound: true },
    { d: 'M12 3v1.8M12 19.2V21M3 12h1.8M19.2 12H21M5.64 5.64l1.27 1.27M17.09 17.09l1.27 1.27M5.64 18.36l1.27-1.27M17.09 6.91l1.27-1.27', stroke: 'current', isRound: true },
  ],
  plansActive: [
    { d: 'M7.5 5.5h9a3.5 3.5 0 0 1 3.5 3.5v7.5a3.5 3.5 0 0 1 -3.5 3.5h-9a3.5 3.5 0 0 1 -3.5 -3.5v-7.5a3.5 3.5 0 0 1 3.5 -3.5z', fill: 'current', stroke: 'current', isRound: true },
    { d: 'M8.5 3.5v3.5M15.5 3.5v3.5', stroke: 'current', isRound: true },
    { d: 'M7.5 11h9', stroke: 'surface', strokeWidth: 1.8, isRound: true },
  ],
  back: [{ d: 'M15 5l-7 7 7 7', stroke: 'current', isRound: true }],
  bell: [{ d: 'M6.5 16.5V11a5.5 5.5 0 0111 0v5.5l1.5 1.5H5zM10.5 20h3', stroke: 'current', isRound: true }],
  play: [{ d: 'M8.5 6.5l9 5.5-9 5.5z', stroke: 'current', isRound: true }],
  stop: [{ d: 'M7.5 7.5h9v9h-9z', stroke: 'current', isRound: true }],
  journalActive: [
    { d: 'M7.5 4h9a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-9a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5z', fill: 'current', stroke: 'current', isRound: true },
    { d: 'M9 4.5v15M12.5 8.5h3', stroke: 'surface', strokeWidth: 1.6, isRound: true },
  ],
  more: [
    { d: 'M3.2 12a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0z', fill: 'current' },
    { d: 'M10.2 12a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0z', fill: 'current' },
    { d: 'M17.2 12a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0z', fill: 'current' },
  ],
  pencil: [{ d: 'M5 19l1-4L16 5l3 3L9 18z', stroke: 'current', isRound: true }],
  camera: [{ d: 'M4 8h3.5L9 5.5h6L16.5 8H20v11H4zM12 10.5a3 3 0 100 6 3 3 0 000-6z', stroke: 'current', isRound: true }],
  peopleActive: [
    { d: 'M5.8 8.2a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0z', fill: 'current', stroke: 'current', isRound: true },
    { d: 'M3.2 19c.3-3.2 2.7-5.2 5.8-5.2s5.5 2 5.8 5.2z', fill: 'current', stroke: 'current', isRound: true },
    { d: 'M16 5.4a3 3 0 010 5.6M17.8 14.5c1.8.7 2.8 2.2 3 4.3', stroke: 'current', strokeWidth: 2.2, isRound: true },
  ],
  message: [{ d: 'M4.5 5.5h15v11h-8l-4 3.5v-3.5h-3z', stroke: 'current', isRound: true }],
  phone: [
    { d: 'M7 4.5h3l1.5 4-2 1.5a10 10 0 004.5 4.5l1.5-2 4 1.5v3a2 2 0 01-2 2C11 19 5 13 5 6.5a2 2 0 012-2z', stroke: 'current', isRound: true },
  ],
  calendar: [{ d: 'M5 6.5h14v13H5zM5 10.5h14M9 4v4M15 4v4', stroke: 'current', isRound: true }],
  heart: [{ d: 'M12 19.5s-7-4.3-7-9.3a3.9 3.9 0 017-2.3 3.9 3.9 0 017 2.3c0 5-7 9.3-7 9.3z', stroke: 'current', isRound: true }],
  book: [{ d: 'M6 4h12v16H6zM10 4v16', stroke: 'current', isRound: true }],
  chat: [{ d: 'M5 6h14v10h-8l-4 3.5V16H5z', stroke: 'current', isRound: true }],
  remember: [{ d: 'M7 4.5h10v15H7zM10 9h4M10 12.5h4', stroke: 'current', isRound: true }],
  kept: [{ d: 'M7 4h10v16l-5-4-5 4z', stroke: 'current', isRound: true }],
  page: [{ d: 'M6 4.5h11.5v15H6zM9.5 4.5v15', stroke: 'current', isRound: true }],
  playTile: [{ d: 'M7 4.5v15l12-7.5z', stroke: 'current', isRound: true }],
  pause: [{ d: 'M6 5h4v14H6zM14 5h4v14h-4z', stroke: 'current', isRound: true }],
  cameraBadge: [{ d: 'M4 8h4l1.5-2.5h5L16 8h4v11H4zM12 10.5a3 3 0 100 6 3 3 0 000-6z', stroke: 'current', isRound: true }],
  appearance: [
    { d: 'M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z', stroke: 'current', isRound: true },
    { d: 'M12 4a8 8 0 010 16z', fill: 'current', stroke: 'current', isRound: true },
  ],
  clock: [
    { d: 'M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z', stroke: 'current', isRound: true },
    { d: 'M12 7.5V12l3 2', stroke: 'current', isRound: true },
  ],
  padlock: [{ d: 'M6 11h12v8.5H6zM8.5 11V8.5a3.5 3.5 0 017 0V11', stroke: 'current', isRound: true }],
  download: [{ d: 'M12 5v10M8 11.5l4 4 4-4M5 19h14', stroke: 'current', isRound: true }],
  trash: [{ d: 'M5 7h14M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7', stroke: 'current', isRound: true }],
};
