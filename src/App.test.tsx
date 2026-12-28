import { configureStore } from '@reduxjs/toolkit';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, expect, it } from 'vitest';
import { App } from './App';
import products from './data/products.json';
import cartReducer from './features/cart/cartSlice';
import { ThemeProvider } from './views/header/theme/theme-provider/ThemeProvider';

function renderShop() {
  const store = configureStore({ reducer: { cart: cartReducer } });
  render(
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>,
  );
}

afterEach(() => localStorage.removeItem('theme'));

it('updates the cart summary when a product is added, doubled and removed', async () => {
  const user = userEvent.setup();
  renderShop();
  const catalog = within(screen.getByRole('list', { name: 'Products' }));
  const cart = within(screen.getByRole('list', { name: 'Cart' }));

  await user.click(catalog.getAllByRole('button', { name: 'add to cart' })[0]);
  expect(cart.getByText(products[0].title)).toBeInTheDocument();
  await user.click(cart.getByRole('button', { name: '+' }));
  expect(screen.getByText('Items quantity: 2')).toBeInTheDocument();
  expect(
    screen.getByText(`Final price: ${(products[0].price * 2).toFixed(2)}$`),
  ).toBeInTheDocument();

  await user.click(cart.getByRole('button', { name: '-' }));
  expect(cart.getByRole('button', { name: '-' })).toBeDisabled();
  await user.click(cart.getByRole('button', { name: 'Remove item from cart' }));
  expect(cart.queryAllByRole('listitem')).toHaveLength(0);
  expect(screen.getByText('Final price: 0.00$')).toBeInTheDocument();
});
