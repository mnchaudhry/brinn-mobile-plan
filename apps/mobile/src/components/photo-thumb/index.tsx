import { Image, View } from 'react-native';
import { IconButton } from '../icon-button';
import { JasminePicture } from '../illustrations/jasmine-picture';
import { usePhotoThumb } from './use-photo-thumb';

interface Props {
  uri: string;
  onRemove?: () => void;
}

export const PhotoThumb = ({ uri, onRemove }: Props) => {
  const { styles, isSample } = usePhotoThumb({ uri });

  return (
    <View style={styles.box}>
      <View style={styles.frame}>{isSample ? <JasminePicture crop="thumb" /> : <Image source={{ uri }} accessibilityLabel="Your photo" style={styles.photo} />}</View>
      {onRemove ? (
        <View style={styles.remove}>
          <IconButton icon="close" label="Remove photo" onPress={onRemove} size={18} iconSize={12} color="onInk" background="ink" isBordered={false} />
        </View>
      ) : null}
    </View>
  );
};
