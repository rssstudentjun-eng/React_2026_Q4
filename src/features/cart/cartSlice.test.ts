import { expect, it } from 'vitest';
import products from '../../data/products.json';
import cartReducer, { addItem } from './cartSlice';

const [first] = products;

it('adds another unit of the same product without duplicating the row', () => {
  const cart = cartReducer(undefined, addItem(first));
  expect(cartReducer(cart, addItem(first))).toEqual([{ ...first, quantity: 2 }]);
});
