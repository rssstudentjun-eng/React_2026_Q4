import {
  type CartItemType,
  changeQuantityItem,
  removeItem,
} from '../../../features/cart/cartSlice.ts';
import { useDispatch } from 'react-redux';
import s from '../Cart.module.scss';

type CartItemProps = {
  item: CartItemType;
};

export const CartItem = ({ item }: CartItemProps) => {
  const dispatch = useDispatch();

  const incQuantity = () => {
    dispatch(changeQuantityItem({ id: item.id, status: 'incrementQuantity' }));
  };

  const descQuantity = () => {
    dispatch(changeQuantityItem({ id: item.id, status: 'decrementQuantity' }));
  };

  return (
    <div className={s.itemWrapper}>
      <p className={s.itemInfo}>{item.title}</p>
      <p className={s.itemInfo}>quantity: {item.quantity}</p>
      <div className={s.btnWrapper}>
        <button className={s.cartBtn} disabled={item.quantity === 1} onClick={descQuantity}>
          -
        </button>
        <button className={s.cartBtn} onClick={incQuantity}>
          +
        </button>
      </div>
      <button className={s.cartBtn} onClick={() => dispatch(removeItem(item.id))}>
        Remove item from cart
      </button>
    </div>
  );
};
