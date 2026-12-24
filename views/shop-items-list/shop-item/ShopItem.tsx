import type { ShopItemType } from '../../../src/features/cart/cartSlice';

type ShopItemProps = {
  item: ShopItemType;
};

export const ShopItem = ({ item }: ShopItemProps) => {
  return <div>{item.title}</div>;
};
