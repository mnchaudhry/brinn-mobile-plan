import { View } from 'react-native';
import { Path, Svg } from 'react-native-svg';
import { PressableScale } from '@/components/pressable-scale';
import { useStyles } from '@/theme/use-styles';
import { createColorSwatchStyles } from '../color-swatch/color-swatch.styles';
import { RAINBOW_WEDGES } from './rainbow-swatch.constants';

interface Props {
  isOpen: boolean;
  isSelected: boolean;
  onToggle: () => void;
}

export const RainbowSwatch = ({ isOpen, isSelected, onToggle }: Props) => {
  const { styles } = useStyles(createColorSwatchStyles);

  return (
    <PressableScale label="Any colour" accessibilityState={{ selected: isSelected, expanded: isOpen }} onPress={onToggle} style={styles.button}>
      <View style={[styles.ring, isSelected && styles.selected]}>
        <View style={styles.fill}>
          <Svg width="100%" height="100%" viewBox="-10 -10 20 20">
            {RAINBOW_WEDGES.map(({ d, color }) => (
              <Path key={d} d={d} fill={color} />
            ))}
          </Svg>
        </View>
      </View>
    </PressableScale>
  );
};
