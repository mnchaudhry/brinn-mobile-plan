import { View } from 'react-native';
import { Chip } from '../chip';
import { CHIP_ROW_STYLES } from './chip-row.constants';

interface Props<Value extends string> {
  label: string;
  options: readonly { value: Value; title: string }[];
  value: Value | null;
  onChange: (value: Value) => void;
}

export const ChipRow = <Value extends string>({ label, options, value, onChange }: Props<Value>) => (
  <View accessibilityLabel={label} style={CHIP_ROW_STYLES.row}>
    {options.map((option) => (
      <Chip key={option.value} title={option.title} isWide isSelected={option.value === value} onPress={() => onChange(option.value)} />
    ))}
  </View>
);
