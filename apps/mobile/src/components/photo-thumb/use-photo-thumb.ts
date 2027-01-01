import { useStyles } from '@/theme/use-styles';
import { createPhotoThumbStyles } from './photo-thumb.styles';

export const usePhotoThumb = ({ uri }: { uri: string }) => {
  const { styles } = useStyles(createPhotoThumbStyles);

  return { styles, isSample: uri.startsWith('sample:') };
};
