import { render, screen } from '@testing-library/react-native';
import { LaunchScreen } from '.';

describe('LaunchScreen', () => {
  it('shows the app name', () => {
    render(<LaunchScreen />);

    expect(screen.getByText('Brinn')).toBeTruthy();
  });
});
