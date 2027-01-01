import { type ReactNode } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';
import { AppText } from '../app-text';
import { SECTION_HEADING_STYLES } from './section-heading.constants';

interface Props {
  title: string;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const SectionHeading = ({ title, children, style }: Props) => (
  <View style={[SECTION_HEADING_STYLES.row, style]}>
    <AppText variant="section" isHeading style={SECTION_HEADING_STYLES.title}>
      {title}
    </AppText>
    {children}
  </View>
);
