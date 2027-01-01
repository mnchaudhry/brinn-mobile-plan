import { useState } from 'react';
import { type LayoutChangeEvent } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { createModeTileStyles } from './mode-tile.styles';

export const useModeTile = () => {
  const { styles } = useStyles(createModeTileStyles);
  const [width, setWidth] = useState(0);

  return { styles, width, measure: ({ nativeEvent }: LayoutChangeEvent) => setWidth(nativeEvent.layout.width - 2) };
};
