import shopItems from '../../src/data/products.json';
import { ShopItem } from './shop-item/ShopItem';

export const ShopItemsList = () => {
  return (
    <ul>
      {shopItems.map((item) => (
        <li key={item.id}>
          <ShopItem item={item} />
        </li>
      ))}
    </ul>
  );
};
