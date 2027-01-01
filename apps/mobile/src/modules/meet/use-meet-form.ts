import { useEffect, useState } from 'react';
import { type MascotShape } from '@brinn/domain/entities/entities.types';
import { MASCOT_SHAPE_NAMES } from '@brinn/domain/entities/settings.constants';
import { MASCOT_COLORS, MASCOT_SHAPE_COLORS } from '@brinn/tokens/colors.constants';
import { useSettings } from '@/hooks/use-settings';
import { useLookStore } from '@/stores/look-store';
import { FIRST_SLIDERS, NAME_TIP } from './meet.constants';
import { type Sliders } from './meet.types';
import { getSliderColor } from './meet.utils';

export const useMeetForm = () => {
  const { settings } = useSettings();
  const setPreview = useLookStore((state) => state.setPreview);
  const [shape, setShape] = useState(settings.mascot);
  const [pickedColor, setPickedColor] = useState(settings.mascotColor);
  const [name, setName] = useState<string | null>(null);
  const [isCustom, setIsCustom] = useState(false);
  const [sliders, setSliders] = useState(FIRST_SLIDERS);
  const color = pickedColor ?? MASCOT_SHAPE_COLORS[shape];
  const isPreset = MASCOT_COLORS.includes(color);
  const shownName = name ?? (settings.mascotName || MASCOT_SHAPE_NAMES[shape]);

  const pickShape = (next: MascotShape) => setShape(next);

  const pickColor = (next: string) => {
    setPickedColor(next);
    setIsCustom(false);
  };

  const changeSliders = (changes: Partial<Sliders>) => {
    const next = { ...sliders, ...changes };
    setSliders(next);
    setPickedColor(getSliderColor(next));
  };

  const toggleCustom = () => {
    setIsCustom(!isCustom);
    if (!isCustom) changeSliders({});
  };

  useEffect(() => setPreview({ shape, color }), [setPreview, shape, color]);

  useEffect(() => () => setPreview(null), [setPreview]);

  return {
    shape,
    color,
    pickedColor,
    isPreset,
    isCustom,
    sliders,
    shownName,
    savedName: name === null ? settings.mascotName : name.trim(),
    tip: name === null && !settings.mascotName ? NAME_TIP : '',
    pickShape,
    pickColor,
    changeSliders,
    toggleCustom,
    setName,
  };
};
