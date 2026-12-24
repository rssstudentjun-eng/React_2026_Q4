import {
  type CartItemType,
  changeQuantityItem,
  removeItem,
} from '../../../features/cart/cartSlice.ts';
import { useDispatch } from 'react-redux';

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
    <>
      <p>{item.title}</p>
      <p>quantity: {item.quantity}</p>
      <div>
        <button disabled={item.quantity === 1} onClick={descQuantity}>
          -
        </button>
        <button onClick={incQuantity}>+</button>
        <button onClick={() => dispatch(removeItem(item.id))}>Remove item from cart</button>
      </div>
    </>
  );
};
