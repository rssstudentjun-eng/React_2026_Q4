import { useState } from 'react';
import s from '../Character.module.scss';

export const InputBlock = ({ onSearch }: { onSearch: (value: string) => void }) => {
  const [inputValue, setInputValue] = useState('');

  const inputChangeHandler = () => {
    onSearch(inputValue);
  };

  return (
    <div className={s.inputWrapper}>
      <input
        className={s.input}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search characters..."
      />
      <button className={s.inputBtn} onClick={inputChangeHandler}>
        Search
      </button>
    </div>
  );
};
