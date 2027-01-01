import { Text, View } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { createLaunchStyles } from './launch.styles';

export const LaunchScreen = () => {
  const { styles } = useStyles(createLaunchStyles);

  return (
    <View style={styles.screen}>
      <Text style={styles.name}>Brinn</Text>
    </View>
  );
};
