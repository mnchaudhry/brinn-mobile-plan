import { useContext } from 'react';
import { DataContext } from '@/providers/data-provider/data-context';

export const useDataContext = () => {
  const value = useContext(DataContext);
  if (!value) throw new Error('useDataContext needs a DataProvider above it');
  return value;
};
