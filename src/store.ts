import { configureStore } from '@reduxjs/toolkit';
import cartReducer, { type CartItemType } from './features/cart/cartSlice';

export type RootState = ReturnType<typeof store.getState>;

const cart_storage_key = 'shop-cart';

function loadCart(): CartItemType[] {
  try {
    const savedCat = localStorage.getItem(cart_storage_key);

    if (savedCat === null) return [];

    const parsedCart = JSON.parse(savedCat);

    return Array.isArray(parsedCart) ? (parsedCart as CartItemType[]) : [];
  } catch {
    return [];
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: {
    cart: loadCart(),
  },
});

store.subscribe(() => {
  const { cart } = store.getState();

  try {
    localStorage.setItem(cart_storage_key, JSON.stringify(cart));
  } catch (error) {
    console.error("Couldn't save cart", error);
  }
});
