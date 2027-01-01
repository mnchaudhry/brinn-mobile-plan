import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import { DARK_COLORS, LIGHT_COLORS } from '@brinn/tokens/colors.constants';
import { useTheme } from '@/theme/use-theme';
import { ThemeProvider } from '.';

const Probe = () => {
  const { colors } = useTheme();
  return <Text>{`${colors.page} ${colors.accent}`}</Text>;
};

describe('ThemeProvider', () => {
  it('gives the light colours with the mascot colour as accent', () => {
    render(
      <ThemeProvider mode="light" color="#E87630">
        <Probe />
      </ThemeProvider>,
    );

    expect(screen.getByText(`${LIGHT_COLORS.page} #E87630`)).toBeTruthy();
  });

  it('gives the dark colours in dark mode', () => {
    render(
      <ThemeProvider mode="dark" color="#F2BC28">
        <Probe />
      </ThemeProvider>,
    );

    expect(screen.getByText(`${DARK_COLORS.page} #F2BC28`)).toBeTruthy();
  });
});
