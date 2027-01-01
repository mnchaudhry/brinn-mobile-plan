import { useState } from 'react';
import { type Horizon } from '@brinn/domain/entities/entities.types';

export const useGalleryControls = () => {
  const [isOn, setIsOn] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [horizon, setHorizon] = useState<Horizon>('week');

  const toggle = () => setIsOn(!isOn);

  const toggleSheet = () => setIsOpen(!isOpen);

  return { isOn, isOpen, horizon, setHorizon, toggle, toggleSheet };
};
