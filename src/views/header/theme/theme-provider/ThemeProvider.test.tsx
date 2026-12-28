import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { App } from '../../../../App';
import cartReducer from '../../../../features/cart/cartSlice';
import { ThemeProvider } from './ThemeProvider';

function renderApp() {
  const store = configureStore({ reducer: { cart: cartReducer } });
  render(
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>,
  );
}

beforeEach(() => localStorage.removeItem('theme'));
afterEach(() => localStorage.removeItem('theme'));

it('starts in light mode and switches the whole app in both directions', async () => {
  const user = userEvent.setup();
  renderApp();
  const main = screen.getByRole('main');
  expect(main).toHaveClass('app--light');

  const darkButton = screen.getByRole('button', { pressed: false });
  await user.click(darkButton);
  expect(darkButton).toHaveAttribute('aria-pressed', 'true');
  expect(main).toHaveClass('app--dark');
  expect(localStorage.getItem('theme')).toBe('dark');

  const lightButton = screen.getByRole('button', { pressed: false });
  await user.click(lightButton);
  expect(lightButton).toHaveAttribute('aria-pressed', 'true');
  expect(main).toHaveClass('app--light');
  expect(localStorage.getItem('theme')).toBe('light');
});
