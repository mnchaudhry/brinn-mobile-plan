import { type ColorName } from '@brinn/tokens/colors.types';
import { type ButtonVariant } from './button.types';

export const BUTTON_TEXT_COLORS: Record<ButtonVariant, ColorName> = { primary: 'onAccent', secondary: 'ink', ghost: 'ink', danger: 'danger', tonal: 'ink' };
