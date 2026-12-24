import { addItem, type ShopItemType } from '../../../features/cart/cartSlice.ts';
import { useDispatch } from 'react-redux';

type ShopItemProps = {
  item: ShopItemType;
};

export const ShopItem = ({ item }: ShopItemProps) => {
  const dispatch = useDispatch();

  return (
    <div>
      <p>{item.title}</p>
      <button onClick={() => dispatch(addItem(item))}>add to cart</button>
    </div>
  );
};
