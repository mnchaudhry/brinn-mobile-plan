import { getNeighbourDays, isWritten } from '@brinn/domain/rules/entries/index';
import { useEntries } from '@/hooks/use-entries';

export const useNeighbourDays = ({ date }: { date: string }) => getNeighbourDays(useEntries().filter(isWritten), date);
