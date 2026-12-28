import { CartSummary } from '../cart/cart-summary/CartSummary.tsx';
import { ThemeController } from './theme/theme-controller/ThemeController.tsx';
import { useContext } from 'react';
import { ThemeContext } from './theme/theme-provider/ThemeProvider.tsx';
import s from './Header.module.scss';

export const Header = () => {
  const themeContext = useContext(ThemeContext);

  if (themeContext === null) {
    throw new Error('Header must be rendered inside ThemeProvider');
  }

  const { theme, setTheme } = themeContext;

  return (
    <header className={s.header}>
      <h1 className={s.headerTitle}>State Manager App</h1>
      <CartSummary />
      <ThemeController value={theme} changeTheme={setTheme} />
    </header>
  );
};
