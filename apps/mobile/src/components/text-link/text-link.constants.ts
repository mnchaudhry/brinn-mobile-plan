import { StyleSheet } from 'react-native';
import { SIZE } from '@brinn/tokens/space.constants';

export const TEXT_LINK_STYLES = StyleSheet.create({
  link: { minHeight: SIZE.touch, justifyContent: 'center', alignSelf: 'center' },
  underlined: { textDecorationLine: 'underline' },
});
