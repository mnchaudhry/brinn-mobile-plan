import { RAINBOW_STOPS } from '@brinn/tokens/colors.constants';
import { createRainbowWedges } from './rainbow-swatch.utils';

export const RAINBOW_WEDGES = createRainbowWedges({ stops: RAINBOW_STOPS, count: 42 });
