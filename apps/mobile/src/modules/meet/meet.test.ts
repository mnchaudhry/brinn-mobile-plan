import { getSliderTracks } from './color-sliders/color-sliders.utils';
import { getSliderColor } from './meet.utils';

describe('getSliderColor', () => {
  it('gets darker as the last slider moves right', () => {
    expect(getSliderColor({ hue: 0, strength: 0, darkness: 0 })).toBe('#e6e6e6');
    expect(getSliderColor({ hue: 0, strength: 0, darkness: 100 })).toBe('#1f1f1f');
  });

  it('draws the last track from light to dark', () => {
    expect(getSliderTracks({ hue: 0, strength: 0, darkness: 45 }).darkness.stops).toEqual(['#e6e6e6', '#828282', '#1f1f1f']);
  });
});
