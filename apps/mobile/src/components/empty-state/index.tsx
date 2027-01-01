import { View } from 'react-native';
import { AppText } from '../app-text';
import { Button } from '../button';
import { EMPTY_STATE_STYLES } from './empty-state.constants';

interface Props {
  text: string;
  action: string;
  onAction: () => void;
}

export const EmptyState = ({ text, action, onAction }: Props) => (
  <View style={EMPTY_STATE_STYLES.box}>
    <AppText color="muted">{text}</AppText>
    <Button title={action} variant="secondary" onPress={onAction} style={EMPTY_STATE_STYLES.action} />
  </View>
);
