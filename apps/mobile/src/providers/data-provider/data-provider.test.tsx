import { Text } from 'react-native';
import { act, render, screen } from '@testing-library/react-native';
import { completeTask } from '@brinn/domain/actions/tasks';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useTasks } from '@/hooks/use-tasks';
import { DataProvider } from '.';

const Probe = () => {
  const deps = useActionDeps();
  const task = useTasks().find(({ id }) => id === 'thank-aisha');
  return <Text onPress={() => void completeTask({ id: 'thank-aisha' }, deps)}>{task?.status ?? 'loading'}</Text>;
};

describe('DataProvider', () => {
  it('shows fixtures and follows changes made through actions', async () => {
    render(
      <DataProvider>
        <Probe />
      </DataProvider>,
    );

    const status = await screen.findByText('active');
    await act(async () => {
      await status.props.onPress?.();
    });

    expect(await screen.findByText('done')).toBeTruthy();
  });
});
