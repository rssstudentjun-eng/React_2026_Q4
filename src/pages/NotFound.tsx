import { Link } from 'react-router';
import s from '../styles/Pages.module.scss';
import btn from '../../views/characters/Character.module.scss';

export const NotFound = () => {
  return (
    <section className={s.notFoundPage}>
      <h1>404: Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className={btn.inputBtn} to="/">
        Go back to the homepage
      </Link>
    </section>
  );
};
