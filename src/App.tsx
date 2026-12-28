import { ShopItemsList } from './views/shop-items-list/ShopItemsList.tsx';
import { Cart } from './views/cart/Cart.tsx';
import { Header } from './views/header/Header.tsx';
import { useContext } from 'react';
import { ThemeContext } from './views/header/theme/theme-provider/ThemeProvider.tsx';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  const themeContext = useContext(ThemeContext);

  if (themeContext === null) {
    throw new Error('Header must be rendered inside ThemeProvider');
  }

  const { theme } = themeContext;

  return (
    <main className={`app app--${theme}`}>
      <Header />
      <ShopItemsList />
      <Cart />
    </main>
  );
}
