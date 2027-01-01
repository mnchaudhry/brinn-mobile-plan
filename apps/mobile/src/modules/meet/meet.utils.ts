import { slidersToHex } from '@brinn/tokens/accent/index';
import { type Sliders } from './meet.types';

export const getSliderColor = ({ hue, strength, darkness }: Sliders) => slidersToHex({ hue, strength, lightness: 90 - darkness * 0.78 });
