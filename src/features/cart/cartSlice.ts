import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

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

export interface CartItemType extends ShopItemType {
  quantity: number;
}

type ChangeQuantityPayload = {
  id: number;
  status: 'incrementQuantity' | 'decrementQuantity';
};

const initialState: CartItemType[] = [];

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<ShopItemType>) => {
      const existingItem = state.find((item) => item.id === action.payload.id);

      if (existingItem) existingItem.quantity += 1;
      else state.push({ ...action.payload, quantity: 1 });
    },
    removeItem: (state, action: PayloadAction<number>) => {
      return state.filter((item) => item.id !== action.payload);
    },
    removeAllItems: (state) => {
      state.length = 0;
    },
    changeQuantityItem: (state, action: PayloadAction<ChangeQuantityPayload>) => {
      const { id, status } = action.payload;
      const cartItem = state.find((item) => item.id === id);

      if (!cartItem) return;

      if (status === 'incrementQuantity') cartItem.quantity += 1;

      if (status === 'decrementQuantity' && cartItem.quantity > 1) cartItem.quantity -= 1;
    },
  },
});

export const { addItem, removeItem, removeAllItems, changeQuantityItem } = cartSlice.actions;
export default cartSlice.reducer;
