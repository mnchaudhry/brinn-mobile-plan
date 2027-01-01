import { type ReactNode } from 'react';
import { Image, View } from 'react-native';
import { type Entry } from '@brinn/domain/entities/entities.types';
import { AppText } from '../app-text';
import { DayMark } from '../day-mark';
import { Icon } from '../icon';
import { JasminePicture } from '../illustrations/jasmine-picture';
import { useDayTile } from './use-day-tile';

interface Props {
  entry: Entry;
  day: string;
  height: number;
  hasPhoto?: boolean;
  children?: ReactNode;
}

export const DayTile = ({ entry, day, height, hasPhoto = true, children }: Props) => {
  const { styles, photo, mark, background, textStyle } = useDayTile({ entry, hasPhoto });

  return entry.locked ? (
    <View style={[styles.tile, styles.locked, { height }]}>
      <AppText maxFontSizeMultiplier={1} style={styles.lockedDay}>
        {day}
      </AppText>
      <Icon name="lock" size={15} />
    </View>
  ) : (
    <View style={[styles.tile, { height, backgroundColor: background }]}>
      {photo ? <View style={styles.photo}>{photo.uri.startsWith('sample:') ? <JasminePicture crop="tile" /> : <Image source={{ uri: photo.uri }} style={styles.photo} />}</View> : null}
      {photo ? <View style={styles.shade} /> : null}
      {mark ? <DayMark mark={mark} isOnPhoto={photo !== null} /> : null}
      {children}
      <AppText maxFontSizeMultiplier={1} style={[styles.day, textStyle]}>
        {day}
      </AppText>
    </View>
  );
};
