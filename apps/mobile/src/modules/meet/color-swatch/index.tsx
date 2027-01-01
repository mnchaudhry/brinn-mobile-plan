import { View } from 'react-native';
import { MASCOT_COLOR_NAMES } from '@brinn/tokens/colors.constants';
import { PressableScale } from '@/components/pressable-scale';
import { useStyles } from '@/theme/use-styles';
import { createColorSwatchStyles } from './color-swatch.styles';

interface Props {
  color: string;
  isSelected: boolean;
  onPick: (color: string) => void;
}

export const ColorSwatch = ({ color, isSelected, onPick }: Props) => {
  const { styles } = useStyles(createColorSwatchStyles);

  return (
    <PressableScale label={MASCOT_COLOR_NAMES[color]} accessibilityState={{ selected: isSelected }} onPress={() => onPick(color)} style={styles.button}>
      <View style={[styles.ring, isSelected && styles.selected]}>
        <View style={[styles.fill, { backgroundColor: color }]} />
      </View>
    </PressableScale>
  );
};
