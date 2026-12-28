import { useSelector } from 'react-redux';
import type { RootState } from '../../../store.ts';

export const CartSummary = () => {
  const cartItems = useSelector((state: RootState) => state.cart);

  const orderSum = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);
  const finalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div>
      <p>Items quantity: {finalQuantity}</p>
      <p>Final price: {orderSum}$</p>
    </div>
  );
};
