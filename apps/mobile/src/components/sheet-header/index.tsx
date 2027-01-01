import { View } from 'react-native';
import { AppText } from '../app-text';
import { IconButton } from '../icon-button';
import { SHEET_HEADER_STYLES } from './sheet-header.constants';

interface Props {
  title: string;
  onClose: () => void;
}

export const SheetHeader = ({ title, onClose }: Props) => (
  <View style={SHEET_HEADER_STYLES.row}>
    <AppText variant="titleSmall" isHeading style={SHEET_HEADER_STYLES.title}>
      {title}
    </AppText>
    <IconButton icon="close" iconSize={20} label="Close" onPress={onClose} />
  </View>
);
