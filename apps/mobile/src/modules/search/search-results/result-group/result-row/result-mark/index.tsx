import { Image, View } from 'react-native';
import { type SearchResult } from '@brinn/domain/rules/search/search.types';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { JasminePicture } from '@/components/illustrations/jasmine-picture';
import { PersonBadge } from '@/components/person-badge';
import { useResultMark } from './use-result-mark';

interface Props {
  result: SearchResult;
}

export const ResultMark = ({ result }: Props) => {
  const { styles, photo, day, icon, color } = useResultMark({ result });

  if (result.source === 'person') return <PersonBadge name={result.title} size={40} color={color} />;
  if (photo) return <View style={styles.photo}>{photo.uri.startsWith('sample:') ? <JasminePicture crop="tile" /> : <Image source={{ uri: photo.uri }} style={styles.photo} />}</View>;
  return <View style={[styles.circle, day !== null && styles.day]}>{day ? <AppText variant="label">{day}</AppText> : <Icon name={icon} size={20} />}</View>;
};
