import shopItems from '../../data/products.json';
import { ShopItem } from './shop-item/ShopItem.tsx';

export const ShopItemsList = () => {
  return (
    <ul aria-label="Products">
      {shopItems.map((item) => (
        <li key={item.id}>
          <ShopItem item={item} />
        </li>
      ))}
    </ul>
  );
};
