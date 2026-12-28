import { addItem, type ShopItemType } from '../../../features/cart/cartSlice.ts';
import { useDispatch } from 'react-redux';
import s from '../ShopItemsList.module.scss';

type ShopItemProps = {
  item: ShopItemType;
};

export const ShopItem = ({ item }: ShopItemProps) => {
  const dispatch = useDispatch();

  return (
    <div
      className={s.itemCard}
      style={item.image ? { backgroundImage: `url("${item.image}")` } : undefined}
    >
      <p className={s.itemTitle}>{item.title}</p>
      <p className={s.priceInfo}>{item.price}$</p>
      <button className={s.baseBtn} onClick={() => dispatch(addItem(item))}>
        add to cart
      </button>
    </div>
  );
};
