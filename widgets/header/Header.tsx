import { Link } from 'react-router';
import s from './Header.module.scss';

export const Header = () => {
  const navigationItems = [
    { label: 'Catalog', path: '/' },
    { label: 'About', path: '/about' },
  ];

  return (
    <header>
      <ul className={s.navList}>
        {navigationItems.map((item) => (
          <li key={item.path} className={s.navItem}>
            <Link to={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </header>
  );
};
