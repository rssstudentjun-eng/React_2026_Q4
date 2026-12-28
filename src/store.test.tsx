import { afterEach, expect, it, vi } from 'vitest';
import products from './data/products.json';
import { addItem } from './features/cart/cartSlice';

afterEach(() => localStorage.removeItem('shop-cart'));

it('restores the cart saved by the previous store', async () => {
  localStorage.removeItem('shop-cart');
  const { store } = await import('./store');
  store.dispatch(addItem(products[0]));

  vi.resetModules();
  const { store: restoredStore } = await import('./store');
  expect(restoredStore.getState().cart).toEqual([{ ...products[0], quantity: 1 }]);
});
