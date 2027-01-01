import { type Entry } from '@brinn/domain/entities/entities.types';
import { getDayMark, getEntryPhoto } from '@brinn/domain/rules/entries/index';
import { PHOTO_TILE } from '@brinn/tokens/colors.constants';
import { useStyles } from '@/theme/use-styles';
import { DAY_MARK_COLORS } from '../day-mark/day-mark.constants';
import { createDayTileStyles } from './day-tile.styles';

export const useDayTile = ({ entry, hasPhoto }: { entry: Entry; hasPhoto: boolean }) => {
  const { styles, colors } = useStyles(createDayTileStyles);
  const photo = hasPhoto ? getEntryPhoto(entry) : null;
  const mark = getDayMark(entry);
  const background = photo ? PHOTO_TILE.base : colors[mark ? DAY_MARK_COLORS[mark] : 'soft2'];
  const textStyle = photo ? { color: PHOTO_TILE.ink } : null;

  return { styles, photo, mark, background, textStyle };
};
