import { CartSummary } from '../cart/cart-summary/CartSummary.tsx';
import { ThemeController } from './theme/theme-controller/ThemeController.tsx';
import { useContext } from 'react';
import { ThemeContext } from './theme/theme-provider/ThemeProvider.tsx';

export const Header = () => {
  const themeContext = useContext(ThemeContext);

  if (themeContext === null) {
    throw new Error('Header must be rendered inside ThemeProvider');
  }

  const { theme, setTheme } = themeContext;

  return (
    <header>
      <h1>State manager app for rss</h1>
      <ThemeController value={theme} changeTheme={setTheme} />
      <CartSummary />
    </header>
  );
};
