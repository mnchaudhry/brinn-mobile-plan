import { type ColorName } from '@brinn/tokens/colors.types';
import { useTheme } from '@/theme/use-theme';
import { Vector } from '../vector';
import { ICON_VIEW_BOX, ICONS } from './icon.constants';
import { type IconName } from './icon.types';

interface Props {
  name: IconName;
  size?: number;
  color?: ColorName;
  strokeWidth?: number;
}

export const Icon = ({ name, size = 22, color = 'ink', strokeWidth = 1.7 }: Props) => {
  const { colors } = useTheme();

  return <Vector shapes={ICONS[name]} viewBox={ICON_VIEW_BOX} width={size} height={size} color={colors[color]} strokeWidth={strokeWidth} />;
};
