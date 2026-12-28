import s from './ThemeController.module.scss';
import { SunIcon } from './icons/SunIcon.tsx';
import { MoonIcon } from './icons/MoonIcon.tsx';
import clsx from 'clsx';
import type { Theme } from '../theme-provider/ThemeProvider.tsx';

type ThemeControllerProps = {
  value: string;
  changeTheme: (theme: Theme) => void;
};

export const ThemeController = ({ value, changeTheme }: ThemeControllerProps) => {
  console.log(value);

  return (
    <div className={s.themeControllerWrapper} aria-label="Select theme">
      <button
        className={clsx(s.themeButton, value === 'light' && s.active)}
        type="button"
        aria-pressed={value === 'light'}
        onClick={() => changeTheme('light')}
      >
        <SunIcon />
      </button>
      <button
        className={clsx(s.themeButton, value === 'dark' && s.active)}
        type="button"
        aria-pressed={value === 'dark'}
        onClick={() => changeTheme('dark')}
      >
        <MoonIcon />
      </button>
    </div>
  );
};
