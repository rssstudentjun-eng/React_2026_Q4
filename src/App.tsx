import { Input } from './shared/ui/input/Input.tsx';
import s from './App.module.scss';
import { useState } from 'react';
import { UnitsSelector } from './entities/weather/ui/UnitSelector.tsx';
import { OutputField } from './entities/weather/ui/OutputField.tsx';
import { Button } from './shared/ui/button/Button.tsx';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

export function App() {
  const [inputValue, setInputValue] = useState('');
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');

  const [searchRequest, setSearchRequest] = useState<{
    city: string;
    units: 'metric' | 'imperial';
  } | null>(null);

  const submitValue = () => {
    const city = inputValue.trim();
    if (!city) return;

    setSearchRequest({ city, units });
  };

  return (
    <main className={s.main}>
      <h1>Weather Dashboard</h1>

      <Input placeholder="Search city..." value={inputValue} changeValue={setInputValue} />

      <Button type="button" className={s.iconInput} onClick={submitValue}>
        Search
      </Button>

      <UnitsSelector units={units} onUnitsChange={setUnits} />

      {searchRequest && (
        <p>
          {searchRequest.city} · {searchRequest.units}
        </p>
      )}

      <OutputField />
    </main>
  );
}
