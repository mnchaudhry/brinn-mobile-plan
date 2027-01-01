import { View } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { Icon } from '../icon';
import { type IconName } from '../icon/icon.types';
import { createIconCircleStyles } from './icon-circle.styles';

interface Props {
  icon: IconName;
  iconSize?: number;
}

export const IconCircle = ({ icon, iconSize = 22 }: Props) => {
  const { styles } = useStyles(createIconCircleStyles);

  return (
    <View style={styles.circle}>
      <Icon name={icon} size={iconSize} />
    </View>
  );
};
