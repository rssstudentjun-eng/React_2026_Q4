import { useState } from 'react';
import s from './SearchForm.module.scss';

export function ErrorDemoButton() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Demo error: weather result failed to render.');
  }

  return (
    <button className={s.inputBtn} type="button" onClick={() => setShouldThrow(true)}>
      Trigger test error
    </button>
  );
}
