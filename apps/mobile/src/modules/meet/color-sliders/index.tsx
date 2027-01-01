import { View } from 'react-native';
import { ColorSlider } from '../color-slider';
import { type Sliders } from '../meet.types';
import { COLOR_SLIDERS_STYLES } from './color-sliders.constants';
import { getSliderTracks } from './color-sliders.utils';

interface Props {
  sliders: Sliders;
  onChange: (changes: Partial<Sliders>) => void;
}

export const ColorSliders = ({ sliders, onChange }: Props) => {
  const { hue, strength, darkness } = getSliderTracks(sliders);

  return (
    <View>
      <ColorSlider label="Colour" value={sliders.hue} max={360} {...hue} onChange={(value) => onChange({ hue: value })} />
      <View style={COLOR_SLIDERS_STYLES.row}>
        <ColorSlider label="Strength" value={sliders.strength} max={100} {...strength} onChange={(value) => onChange({ strength: value })} />
        <ColorSlider label="Light to dark" value={sliders.darkness} max={100} {...darkness} onChange={(value) => onChange({ darkness: value })} />
      </View>
    </View>
  );
};
