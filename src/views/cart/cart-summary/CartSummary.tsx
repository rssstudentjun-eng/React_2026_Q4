import { useSelector } from 'react-redux';
import type { RootState } from '../../../store.ts';
import s from '../../header/Header.module.scss';

export const CartSummary = () => {
  const cartItems = useSelector((state: RootState) => state.cart);

  const orderSum = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);
  const finalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className={s.orderSummaryWrapper}>
      <p className={s.orderItem}>Items quantity: {finalQuantity}</p>
      <p className={s.orderItem}>Final price: {orderSum}$</p>
    </div>
  );
};
