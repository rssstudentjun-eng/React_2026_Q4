import s from '../styles/Pages.module.scss';
import btn from '../../views/characters/Character.module.scss';

export const About = () => {
  return (
    <section className={s.notFoundPage}>
      <h1>About</h1>
      <p>This character catalog was built for the RS School React course.</p>
      <p>
        <a
          className={btn.inputBtn}
          href="https://github.com/rssstudentjun-eng"
          rel="noreferrer"
          target="_blank"
        >
          Created by : Dzmitry Poltaradnev
        </a>
      </p>
      <p>
        <a
          className={btn.inputBtn}
          href="https://rs.school/courses/reactjs"
          rel="noreferrer"
          target="_blank"
        >
          RS School React Course
        </a>
      </p>
    </section>
  );
};
