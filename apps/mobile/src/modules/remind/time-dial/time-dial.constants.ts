export const DIAL = { width: 342, height: 212, centerX: 171, centerY: 184, radius: 150, knob: 52 };

export const DIAL_ARC = 'M21 184A150 150 0 0 1 321 184';

export const DIAL_LENGTH = Math.PI * DIAL.radius;

export const DIAL_TICKS = Array.from({ length: 11 }, (_, index) => {
  const angle = Math.PI * (1 - (index + 1) / 12);
  const isQuarter = (index + 1) % 3 === 0;
  const point = (radius: number) => `${(DIAL.centerX + radius * Math.cos(angle)).toFixed(1)} ${(DIAL.centerY - radius * Math.sin(angle)).toFixed(1)}`;
  return { d: `M${point(isQuarter ? 122 : 126)}L${point(134)}`, opacity: isQuarter ? 1 : 0.45 };
});
