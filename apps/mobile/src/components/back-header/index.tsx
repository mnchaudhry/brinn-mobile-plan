import { type ReactNode } from 'react';
import { View } from 'react-native';
import { AppText } from '../app-text';
import { IconButton } from '../icon-button';
import { BACK_HEADER_STYLES } from './back-header.constants';
import { useBackHeader } from './use-back-header';

interface Props {
  title?: string;
  onTitleLongPress?: () => void;
  children?: ReactNode;
}

export const BackHeader = ({ title, onTitleLongPress, children }: Props) => {
  const { goBack } = useBackHeader();

  return (
    <View style={BACK_HEADER_STYLES.row}>
      <IconButton icon="back" label="Back" onPress={goBack} />
      <AppText variant="titleSmall" isHeading onLongPress={onTitleLongPress} style={BACK_HEADER_STYLES.title}>
        {title}
      </AppText>
      {children}
    </View>
  );
};
