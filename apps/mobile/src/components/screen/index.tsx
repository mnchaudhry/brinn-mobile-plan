import { type ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, type ScrollViewProps, View } from 'react-native';
import { type ColorName } from '@brinn/tokens/colors.types';
import { useScreen } from './use-screen';

interface Props extends Omit<ScrollViewProps, 'children' | 'style'> {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  hasBottomInset?: boolean;
  background?: ColorName;
}

export const Screen = ({ children, header, footer, hasBottomInset = false, background = 'page', contentContainerStyle, ...props }: Props) => {
  const { styles, colors, paddings } = useScreen({ hasBottomInset });

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.screen, { paddingTop: paddings.top, backgroundColor: colors[background] }]}>
      {header}
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, !footer && { paddingBottom: paddings.bottom }, contentContainerStyle]} {...props}>
        {children}
      </ScrollView>
      {footer ? <View style={[styles.footer, { paddingBottom: paddings.bottom }]}>{footer}</View> : null}
    </KeyboardAvoidingView>
  );
};
