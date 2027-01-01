import { type PropsWithChildren } from 'react';
import { DataContext } from './data-context';
import { useDataProvider } from './use-data-provider';

export const DataProvider = ({ children }: PropsWithChildren) => {
  const { value } = useDataProvider();

  return value ? <DataContext.Provider value={value}>{children}</DataContext.Provider> : null;
};
