import { type VectorShape } from '../../vector/vector.types';
import { type Outfit } from './outfits.types';

export const OUTFITS: Readonly<Record<string, Outfit>> = {
  'first-words': {
    slot: 'neck',
    shapes: [
      { d: 'M470 705L300 630q-20 75 0 150zM470 705l170-75q20 75 0 150z', fill: '#E4577E' },
      { d: 'M458 664h24a26 26 0 0 1 26 26v30a26 26 0 0 1 -26 26h-24a26 26 0 0 1 -26 -26v-30a26 26 0 0 1 26 -26z', fill: '#B93A60' },
    ],
    crop: '270 506 400 400',
  },
  'fresh-start': {
    slot: 'hat',
    shapes: [
      { d: 'M268 160Q470 66 666 160L704 236Q470 128 230 236z', fill: '#E4577E' },
      { d: 'M252 190Q470 90 682 190L691 208Q470 106 243 208z', fill: '#FFFFFF' },
    ],
    crop: '217 -87 500 500',
  },
  'picture-this': {
    slot: 'neck',
    shapes: [
      { d: 'M130 480Q300 700 470 690T800 470', stroke: '#5B4636', strokeWidth: 20 },
      { d: 'M400 650l22-36h96l22 36z', fill: '#2B2B2A' },
      { d: 'M360 640h220a30 30 0 0 1 30 30v112a30 30 0 0 1 -30 30h-220a30 30 0 0 1 -30 -30v-112a30 30 0 0 1 30 -30z', fill: '#2B2B2A' },
      { d: 'M410 726a60 60 0 1 0 120 0a60 60 0 1 0 -120 0z', fill: '#F4F3EE' },
      { d: 'M432 726a38 38 0 1 0 76 0a38 38 0 1 0 -76 0z', fill: '#5C93B8' },
      { d: 'M559 676a13 13 0 1 0 26 0a13 13 0 1 0 -26 0z', fill: '#F2B84B' },
    ],
    crop: '115 291 700 700',
  },
  'full-page': {
    slot: 'hat',
    shapes: [
      { d: 'M210 120C190 0 340-60 500-50S760 20 724 120Q470 40 210 120z', fill: '#7B63B5' },
      { d: 'M210 120Q470 40 724 120L712 158Q470 80 226 158z', fill: '#5E4896' },
      { d: 'M486-46q-4-34 18-50', stroke: '#5E4896', strokeWidth: 22, isRound: true },
    ],
    crop: '180 -259 580 580',
  },
  'on-a-roll': {
    slot: 'neck',
    shapes: [
      { d: 'M590 700l150-6 34 236-150 22z', fill: '#C9632F' },
      { d: 'M58 640Q450 764 842 640L860 762Q450 890 40 762z', fill: '#E8834C' },
      { d: 'M640 862l128-18M646 902l128-18', fill: '#000000', stroke: '#F9D9BF', strokeWidth: 16 },
    ],
    crop: '0 0 64 64',
  },
  'all-set': {
    slot: 'eye',
    shapes: [
      { d: 'M196 262Q450 214 704 258', stroke: '#0C0E0D', strokeWidth: 30 },
      { d: 'M288 196h74a74 74 0 0 1 74 74v52a74 74 0 0 1 -74 74h-74a74 74 0 0 1 -74 -74v-52a74 74 0 0 1 74 -74z', fill: '#0C0E0D' },
      { d: 'M544 192h74a74 74 0 0 1 74 74v52a74 74 0 0 1 -74 74h-74a74 74 0 0 1 -74 -74v-52a74 74 0 0 1 74 -74z', fill: '#0C0E0D' },
      { d: 'M262 300l64-60M518 296l64-60', fill: '#000000', stroke: '#6D6D69', strokeWidth: 22, isRound: true },
    ],
    crop: '200 45 500 500',
  },
  'thought-of-you': {
    slot: 'ear',
    shapes: [
      { d: 'M639 112a46 46 0 1 0 92 0a46 46 0 1 0 -92 0z', fill: '#FFFFFF', stroke: '#E3DFD0', strokeWidth: 6 },
      { d: 'M698 155a46 46 0 1 0 92 0a46 46 0 1 0 -92 0z', fill: '#FFFFFF', stroke: '#E3DFD0', strokeWidth: 6 },
      { d: 'M676 224a46 46 0 1 0 92 0a46 46 0 1 0 -92 0z', fill: '#FFFFFF', stroke: '#E3DFD0', strokeWidth: 6 },
      { d: 'M602 224a46 46 0 1 0 92 0a46 46 0 1 0 -92 0z', fill: '#FFFFFF', stroke: '#E3DFD0', strokeWidth: 6 },
      { d: 'M580 155a46 46 0 1 0 92 0a46 46 0 1 0 -92 0z', fill: '#FFFFFF', stroke: '#E3DFD0', strokeWidth: 6 },
      { d: 'M649 172a36 36 0 1 0 72 0a36 36 0 1 0 -72 0z', fill: '#F2B84B' },
    ],
    crop: '560 50 250 250',
  },
  'inner-circle': {
    slot: 'hat',
    shapes: [
      { d: 'M330 116L470-170 616 116Q470 60 330 116z', fill: '#5C93B8' },
      { d: 'M383 6l172-10 32 62-236 14z', fill: '#F2B84B' },
      { d: 'M432 -170a38 38 0 1 0 76 0a38 38 0 1 0 -76 0z', fill: '#E4577E' },
    ],
    crop: '295 -210 350 350',
  },
  'true-to-your-word': {
    slot: 'neck',
    shapes: [
      { d: 'M610 500h100l-26 130h-48z', fill: '#5C93B8' },
      { d: 'M574 690a86 86 0 1 0 172 0a86 86 0 1 0 -172 0z', fill: '#F2B84B' },
      { d: 'M600 690a60 60 0 1 0 120 0a60 60 0 1 0 -120 0z', fill: '#F8D282' },
      { d: 'M632 692l20 22 40-46', stroke: '#0C0E0D', strokeWidth: 16, isRound: true },
    ],
    crop: '490 480 340 340',
  },
  'second-nature': {
    slot: 'hat',
    shapes: [
      { d: 'M256 176C262 10 360-64 470-64C580-64 678 10 684 176Q470 80 256 176z', fill: '#3F6F8F' },
      { d: 'M240 150Q470 50 702 150L716 214Q470 116 224 214z', fill: '#7FB0CC' },
      { d: 'M424 -74a46 46 0 1 0 92 0a46 46 0 1 0 -92 0z', fill: '#F4F3EE' },
    ],
    crop: '220 -215 500 500',
  },
  'old-friends': {
    slot: 'hat',
    shapes: [
      { d: 'M310 110L296-60l96 70L470-90l80 100 96-70-16 170Q470 60 310 110z', fill: '#F2B84B' },
      { d: 'M450 38a20 20 0 1 0 40 0a20 20 0 1 0 -40 0z', fill: '#E4577E' },
      { d: 'M364 52a14 14 0 1 0 28 0a14 14 0 1 0 -28 0z', fill: '#F4F3EE' },
      { d: 'M548 52a14 14 0 1 0 28 0a14 14 0 1 0 -28 0z', fill: '#F4F3EE' },
    ],
    crop: '290 -170 360 360',
  },
};

export const SCARF_ICON: readonly VectorShape[] = [
  { d: 'M36 30l12-2 6 30-12 2z', fill: '#C9632F' },
  { d: 'M32 6C14 6 5 14 5 23s10 17 27 17 27-8 27-17S50 6 32 6zm0 9c10 0 16 3 16 7s-6 7-16 7-16-3-16-7 6-7 16-7z', fill: '#E8834C', fillRule: 'evenodd' },
  { d: 'M43 49l9-1.5M44 54l9-1.5', fill: '#000000', stroke: '#F9D9BF', strokeWidth: 2 },
];

export const BADGE_BACKINGS: readonly (readonly VectorShape[])[] = [
  [{ d: 'M2 32a30 30 0 1 0 60 0a30 30 0 1 0 -60 0z', fill: '#CFC3EA' }],
  [
    { d: 'M22 4h20a18 18 0 0 1 18 18v20a18 18 0 0 1 -18 18h-20a18 18 0 0 1 -18 -18v-20a18 18 0 0 1 18 -18z', fill: '#F6CFA6' },
  ],
  [
    { d: 'M32 2c7 0 9 5 14 8s11 3 14 10-1 9-1 14 3 10-2 16-10 3-14 6-6 7-12 6-6-6-11-8-11-2-14-8 1-9 0-14S1 22 5 16s10-4 14-7S25 2 32 2z', fill: '#F3BDD0' },
  ],
  [
    { d: 'M41.5 32a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0z', fill: '#F5E3A8' },
    { d: 'M35.6 46.1a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0z', fill: '#F5E3A8' },
    { d: 'M21.5 52a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0z', fill: '#F5E3A8' },
    { d: 'M7.4 46.1a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0z', fill: '#F5E3A8' },
    { d: 'M1.5 32a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0z', fill: '#F5E3A8' },
    { d: 'M7.4 17.9a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0z', fill: '#F5E3A8' },
    { d: 'M21.5 12a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0z', fill: '#F5E3A8' },
    { d: 'M35.6 17.9a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0z', fill: '#F5E3A8' },
    { d: 'M11 32a21 21 0 1 0 42 0a21 21 0 1 0 -42 0z', fill: '#F5E3A8' },
  ],
];
