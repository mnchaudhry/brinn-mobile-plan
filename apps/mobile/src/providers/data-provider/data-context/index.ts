import { createContext } from 'react';
import { type DataContextValue } from './data-context.types';

export const DataContext = createContext<DataContextValue | null>(null);
