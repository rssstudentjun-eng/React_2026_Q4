import { Link } from 'react-router';

export const Header = () => {
  const navigationItems = [
    { label: 'Catalog', path: '/' },
    { label: 'About', path: '/about' },
  ];

  return (
    <header>
      <ul>
        {navigationItems.map((item) => (
          <li key={item.path}>
            <Link to={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </header>
  );
};
