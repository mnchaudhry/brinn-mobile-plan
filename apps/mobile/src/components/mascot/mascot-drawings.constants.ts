import { type MascotShape } from '@brinn/domain/entities/entities.types';
import { type MascotDrawing } from './mascot.types';

export const MASCOT_DRAWINGS: Record<MascotShape, MascotDrawing> = {
  rocky: {
    body: 'M48 760C70 470 195 95 470 55C740 95 850 470 852 760H48Z',
    eyes: [{ x: 340, y: 300 }, { x: 560, y: 295 }],
    eye: { rx: 116, ry: 120 },
    pupil: { rx: 84, ry: 88 },
    happy: ['M256 330Q340 210 424 330', 'M476 325Q560 205 644 325'],
    sleep: ['M256 300Q340 370 424 300', 'M476 295Q560 365 644 295'],
    mouth: { cx: 450, cy: 590, rx: 42, ry: 70 },
    slots: { hat: '', ear: '', eye: '', neck: '' },
  },
  tide: {
    body: 'M36 760C50 480 90 260 180 150C240 70 310 40 380 70C420 30 480 20 520 70C590 40 660 70 720 150C810 260 850 480 864 760H36Z',
    eyes: [{ x: 300, y: 280 }, { x: 600, y: 280 }],
    eye: { rx: 130, ry: 88 },
    pupil: { rx: 90, ry: 60 },
    happy: ['M206 310Q300 190 394 310', 'M506 310Q600 190 694 310'],
    sleep: ['M206 280Q300 350 394 280', 'M506 280Q600 350 694 280'],
    mouth: { cx: 450, cy: 520, rx: 120, ry: 36 },
    slots: { hat: 'translate(-70 -46) scale(1.15 1.02)', ear: 'translate(60 -20)', eye: 'translate(-135 25) scale(1.3 0.86)', neck: 'translate(0 0)' },
  },
  ember: {
    body: 'M110 760C100 540 140 360 220 240C280 150 350 70 420 28C445 8 470 18 455 70C500 40 560 80 610 150C690 260 760 420 790 760H110Z',
    eyes: [{ x: 355, y: 310 }, { x: 525, y: 300 }],
    eye: { rx: 92, ry: 128 },
    pupil: { rx: 66, ry: 94 },
    happy: ['M289 340Q355 220 421 340', 'M459 330Q525 210 591 330'],
    sleep: ['M289 310Q355 380 421 310', 'M459 300Q525 370 591 300'],
    mouth: { cx: 455, cy: 540, rx: 28, ry: 100 },
    slots: { hat: 'translate(74 34) scale(0.79)', ear: 'translate(-105 50)', eye: 'translate(74 -7) scale(0.81 1.05)', neck: 'translate(66 60) scale(0.85 0.93)' },
  },
  bloom: {
    body: 'M80 760C55 560 95 400 160 300C90 240 70 150 160 120C180 50 270 20 360 80C410 15 490 15 540 80C630 20 720 50 740 120C830 150 810 240 740 300C805 400 845 560 820 760H80Z',
    eyes: [{ x: 345, y: 320 }, { x: 555, y: 320 }],
    eye: { rx: 108, ry: 112 },
    pupil: { rx: 78, ry: 82 },
    happy: ['M267 350Q345 230 423 350', 'M477 350Q555 230 633 350'],
    sleep: ['M267 320Q345 390 423 320', 'M477 320Q555 390 633 320'],
    mouth: { cx: 450, cy: 560, rx: 34, ry: 34 },
    slots: { hat: 'translate(-20 0) scale(1)', ear: 'translate(30 10)', eye: 'translate(9 37) scale(0.98 0.95)', neck: 'translate(18 10) scale(0.96 1)' },
  },
};
