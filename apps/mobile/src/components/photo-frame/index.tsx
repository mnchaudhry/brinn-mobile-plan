import { Image, View } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { JasminePicture } from '../illustrations/jasmine-picture';
import { PHOTO_FRAME_STYLES } from './photo-frame.constants';

interface Props {
  uri: string;
  label: string;
  height: number;
  radius?: number;
}

export const PhotoFrame = ({ uri, label, height, radius = RADIUS.card }: Props) => (
  <View accessible accessibilityRole="image" accessibilityLabel={label} style={[PHOTO_FRAME_STYLES.frame, { height, borderRadius: radius }]}>
    {uri.startsWith('sample:') ? <JasminePicture /> : <Image source={{ uri }} style={PHOTO_FRAME_STYLES.photo} />}
  </View>
);
