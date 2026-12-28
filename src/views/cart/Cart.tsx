import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store.ts';
import { CartItem } from './cart-item/CartItem.tsx';
import { removeAllItems } from '../../features/cart/cartSlice.ts';
import s from './Cart.module.scss';

export const Cart = () => {
  const cartItems = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className={s.cart}>
      <ul aria-label="Cart">
        {cartItems.map((item) => (
          <li key={item.id}>
            <CartItem item={item} />
          </li>
        ))}
      </ul>
      <button className={s.cartBtn} onClick={() => dispatch(removeAllItems())}>
        Clear cart
      </button>
    </div>
  );
};
