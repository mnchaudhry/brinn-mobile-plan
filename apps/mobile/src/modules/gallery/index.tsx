import { View } from 'react-native';
import { MASCOT_SHAPES } from '@brinn/domain/entities/settings.constants';
import { MASCOT_COLORS } from '@brinn/tokens/colors.constants';
import { AppText } from '@/components/app-text';
import { BackHeader } from '@/components/back-header';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { AvatarPicture } from '@/components/illustrations/avatar-picture';
import { OUTFITS } from '@/components/illustrations/outfits/outfits.constants';
import { Mascot } from '@/components/mascot';
import { Screen } from '@/components/screen';
import { BUTTONS, GALLERY_STYLES, MOODS } from './gallery.constants';
import { GalleryControls } from './gallery-controls';
import { GallerySection } from './gallery-section';
import { useGallery } from './use-gallery';

export const GalleryScreen = () => {
  const { iconNames, toggleMode } = useGallery();

  return (
    <Screen
      header={
        <BackHeader title="Gallery">
          <Button isSmall title="Light or dark" variant="secondary" onPress={toggleMode} />
        </BackHeader>
      }
    >
      <View style={GALLERY_STYLES.column}>
        <GallerySection title="Moods">
          {MOODS.map((mood) => (
            <Mascot key={mood} size={90} mood={mood} />
          ))}
        </GallerySection>
        <GallerySection title="Shapes and colours">
          {MASCOT_SHAPES.flatMap((shape) => MASCOT_COLORS.map((color) => <Mascot key={`${shape}-${color}`} size={40} shape={shape} color={color} wearing={null} />))}
        </GallerySection>
        <GallerySection title="Outfits">
          {Object.keys(OUTFITS).flatMap((key) => MASCOT_SHAPES.map((shape) => <Mascot key={`${key}-${shape}`} size={60} shape={shape} wearing={key} />))}
        </GallerySection>
        <GallerySection title="Icons">
          {iconNames.map((name) => (
            <Icon key={name} name={name} />
          ))}
        </GallerySection>
        <GallerySection title="Pictures">
          <View style={{ width: 60, height: 60 }}>
            <AvatarPicture />
          </View>
        </GallerySection>
        <GallerySection title="Buttons">
          {BUTTONS.map((variant) => (
            <Button key={variant} title={variant} variant={variant} onPress={toggleMode} />
          ))}
        </GallerySection>
        <AppText variant="section">Controls</AppText>
        <GalleryControls />
      </View>
    </Screen>
  );
};
