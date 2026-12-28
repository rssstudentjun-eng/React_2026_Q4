import shopItems from '../../data/products.json';
import { ShopItem } from './shop-item/ShopItem.tsx';
import s from './ShopItemsList.module.scss';

export const ShopItemsList = () => {
  return (
    <div className={s.itemsSection}>
      <h2 className={s.title}>Shop Items</h2>
      <ul className={s.itemsListWrapper} aria-label="Products">
        {shopItems.map((item) => (
          <li key={item.id}>
            <ShopItem item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
};
