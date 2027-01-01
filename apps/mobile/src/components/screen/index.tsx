import { type ReactNode } from 'react';
import { ScrollView, type ScrollViewProps, View } from 'react-native';
import { type ColorName } from '@brinn/tokens/colors.types';
import { KeyboardSpace } from '../keyboard-space';
import { useScreen } from './use-screen';

interface Props extends Omit<ScrollViewProps, 'children' | 'style'> {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  hasBottomInset?: boolean;
  background?: ColorName;
  scrollKey?: string;
}

export const Screen = ({ children, header, footer, hasBottomInset = false, background = 'page', scrollKey, contentContainerStyle, ...props }: Props) => {
  const { styles, colors, paddings } = useScreen({ hasBottomInset });

  return (
    <KeyboardSpace style={[styles.screen, { paddingTop: paddings.top, backgroundColor: colors[background] }]}>
      {header}
      <ScrollView key={scrollKey} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, !footer && { paddingBottom: paddings.bottom }, contentContainerStyle]} {...props}>
        {children}
      </ScrollView>
      {footer ? <View style={[styles.footer, { paddingBottom: paddings.bottom }]}>{footer}</View> : null}
    </KeyboardSpace>
  );
};
