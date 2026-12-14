import { useState, type FormEvent } from 'react';
import { Button } from '../../../shared/ui/button/Button.tsx';
import { Input } from '../../../shared/ui/input/Input.tsx';
import { UnitsSelector } from './UnitSelector.tsx';
import type { Units } from '../api/types.ts';
import s from './SearchForm.module.scss';

type SearchFormProps = {
  onSearch: (city: string, units: Units) => void;
};

export function SearchForm({ onSearch }: SearchFormProps) {
  const [inputValue, setInputValue] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const city = inputValue.trim();
    if (!city) return;

    onSearch(city, units);
    setInputValue('');
  };

  return (
    <form className={s.inputWrapper} onSubmit={handleSubmit}>
      <Input
        id="city"
        value={inputValue}
        changeValue={setInputValue}
        onClose={() => setInputValue('')}
      />
      <Button className={s.inputBtn} type="submit">
        Search
      </Button>
      <UnitsSelector units={units} onUnitsChange={setUnits} />
    </form>
  );
}
