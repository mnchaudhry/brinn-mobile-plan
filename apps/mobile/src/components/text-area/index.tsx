import { type TextInputProps } from 'react-native';
import { TextField } from '../text-field';
import { TEXT_AREA_STYLES } from './text-area.constants';

interface Props extends Omit<TextInputProps, 'multiline'> {
  label: string;
  minHeight?: number;
  isBare?: boolean;
}

export const TextArea = ({ minHeight = 96, isBare = false, style, ...props }: Props) => (
  <TextField multiline isBare={isBare} style={[{ minHeight }, !isBare && TEXT_AREA_STYLES.padded, style]} {...props} />
);
