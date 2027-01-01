import { AppShell } from '@/layouts/app-shell';
import { DataProvider } from '@/providers/data-provider';
import { useRootLayout } from './use-root-layout';

export const RootLayout = () => {
  const { isReady } = useRootLayout();

  return isReady ? (
    <DataProvider>
      <AppShell />
    </DataProvider>
  ) : null;
};
