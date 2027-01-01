import { slidersToHex } from '@brinn/tokens/accent/index';
import { type Sliders } from '../meet.types';
import { getSliderColor } from '../meet.utils';
import { HUE_STOPS, HUE_TRACK } from './color-sliders.constants';

export const getSliderTracks = (sliders: Sliders) => {
  const current = getSliderColor(sliders);
  return {
    hue: { thumb: slidersToHex({ ...HUE_TRACK, hue: sliders.hue }), stops: HUE_STOPS.map((hue) => slidersToHex({ ...HUE_TRACK, hue })) },
    strength: { thumb: current, stops: [0, 100].map((strength) => getSliderColor({ ...sliders, strength })) },
    darkness: { thumb: current, stops: [0, 50, 100].map((darkness) => getSliderColor({ ...sliders, darkness })) },
  };
};
