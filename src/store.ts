import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './features/cart/cartSlice';
export type RootState = ReturnType<typeof store.getState>;

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
