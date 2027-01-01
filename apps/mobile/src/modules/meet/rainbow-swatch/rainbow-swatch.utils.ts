import { mixColors } from '@brinn/tokens/accent/index';

export const createRainbowWedges = ({ stops, count }: { stops: readonly string[]; count: number }) =>
  Array.from({ length: count }, (_, index) => {
    const position = (index / count) * (stops.length - 1);
    const from = stops[Math.floor(position)] ?? '';
    const to = stops[Math.floor(position) + 1] ?? from;
    const point = (turn: number) => `${(Math.cos(turn) * 15).toFixed(2)} ${(Math.sin(turn) * 15).toFixed(2)}`;
    const angle = (index / count) * Math.PI * 2;
    return { d: `M0 0L${point(angle)}L${point(angle + (Math.PI * 2.2) / count)}z`, color: mixColors(from, to, position % 1) };
  });
