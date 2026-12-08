import { Input } from './shared/ui/input/Input.tsx';
import { LensIcon } from './shared/ui/Icons/LensIcon.tsx';
import s from './App.module.scss';
import { useState } from 'react';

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

  return (
    <main className={s.main}>
      <h1>Weather Dashboard</h1>
      <Input
        placeholder="Search city..."
        icon={<LensIcon />}
        value={inputValue}
        onChangeVal={setInputValue}
      ></Input>
    </main>
  );
}
