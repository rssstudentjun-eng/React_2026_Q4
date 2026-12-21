import { useState } from 'react';

export const InputBlock = ({ onSearch }: { onSearch: (value: string) => void }) => {
  const [inputValue, setInputValue] = useState('');

  const inputChangeHandler = () => {
    onSearch(inputValue);
  };

  return (
    <div>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search characters..."
      />
      <button onClick={inputChangeHandler}>Search</button>
    </div>
  );
};
