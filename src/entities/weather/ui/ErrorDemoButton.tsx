import { useState } from 'react';

export function ErrorDemoButton() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Demo error: weather result failed to render.');
  }

  return (
    <button type="button" onClick={() => setShouldThrow(true)}>
      Trigger test error
    </button>
  );
}
