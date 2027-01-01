import { Image, View } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { AppText } from '../app-text';
import { AvatarPicture } from '../illustrations/avatar-picture';
import { createAvatarStyles } from './avatar.styles';

interface Props {
  name: string;
  uri: string | null;
  size?: number;
}

export const Avatar = ({ name, uri, size = 40 }: Props) => {
  const { styles } = useStyles(createAvatarStyles);

  return (
    <View style={[styles.circle, { width: size, height: size }, size > 48 && styles.large]}>
      {uri === 'sample:avatar' ? <AvatarPicture /> : null}
      {uri && uri !== 'sample:avatar' ? <Image source={{ uri }} style={styles.photo} /> : null}
      {uri ? null : <AppText variant={size > 48 ? 'title' : 'label'}>{name.charAt(0).toUpperCase() || 'B'}</AppText>}
    </View>
  );
};
