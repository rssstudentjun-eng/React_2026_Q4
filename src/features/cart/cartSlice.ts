import { createSlice } from '@reduxjs/toolkit';

export interface RatingType {
  rate: number;
  count: number;
}

export interface ShopItemType {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: RatingType;
}

export interface CartItem extends ShopItemType {
  quantity: number;
}

const initialState: CartItem[] = [];

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (_state, _action) => {},
    removeItem: (_state, _action) => {},
    removeAllItems: (_state, _action) => {},
  },
});

export const { addItem, removeItem, removeAllItems } = cartSlice.actions;
export default cartSlice.reducer;
