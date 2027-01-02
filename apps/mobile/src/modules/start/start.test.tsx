import { act, fireEvent, screen } from '@testing-library/react-native';
import { scheduleNotificationAsync } from 'expo-notifications';
import { router } from 'expo-router';
import { renderRouter } from 'expo-router/testing-library';

describe('Onboarding', () => {
  it('goes from the opening to Today with the chosen mascot, name and times', async () => {
    const { getPathname } = renderRouter('app', { initialUrl: '/' });

    fireEvent.press(await screen.findByRole('button', { name: /^Brinn\. The assistant/ }));
    fireEvent.press(await screen.findByRole('button', { name: 'Flame' }));
    expect(screen.getByLabelText('Its name').props.value).toBe('Ember');
    expect(screen.getByText('My suggestion. Change it if you like')).toBeTruthy();
    fireEvent.changeText(screen.getByLabelText('Its name'), 'Coco');
    fireEvent.press(screen.getByRole('button', { name: 'Nice to meet you' }));

    fireEvent.press((await screen.findAllByRole('button', { name: 'Other' }))[0]);
    for (let press = 0; press < 15; press += 1) fireEvent.press(screen.getByRole('button', { name: '5 minutes earlier' }));
    fireEvent.press(screen.getByRole('button', { name: 'Set 6:45 am' }));
    expect(screen.getByRole('button', { name: '6:45' })).toBeTruthy();
    fireEvent.press(screen.getByRole('button', { name: 'Sounds good' }));

    expect(await screen.findByRole('button', { name: 'Talk to Coco, or add something' })).toBeTruthy();
    expect(getPathname()).toBe('/today');
    expect(router.canGoBack()).toBe(false);
    expect(scheduleNotificationAsync).toHaveBeenCalledWith(expect.objectContaining({ identifier: 'daily-morning', trigger: { type: 'daily', hour: 6, minute: 45 } }));
    await act(async () => undefined);
  });
});
