import { type PropsWithChildren } from 'react';
import { View } from 'react-native';
import { SectionHeading } from '@/components/section-heading';
import { GALLERY_STYLES } from '../gallery.constants';

interface Props extends PropsWithChildren {
  title: string;
}

export const GallerySection = ({ title, children }: Props) => (
  <>
    <SectionHeading title={title} />
    <View style={GALLERY_STYLES.row}>{children}</View>
  </>
);
