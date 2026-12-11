import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { ErrorDemoButton } from '../../../entities/weather/ui/ErrorDemoButton.tsx';
import { ErrorBoundary } from './ErrorBoundary.tsx';

afterEach(() => {
  vi.restoreAllMocks();
});

it('shows a fallback, logs the error, and recovers on retry', async () => {
  const user = userEvent.setup();
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {
    // Suppress the expected error in the test output.
  });

  render(
    <>
      <h2>Saved locations</h2>
      <ErrorBoundary>
        <p>Weather result</p>
        <ErrorDemoButton />
      </ErrorBoundary>
    </>,
  );

  await user.click(screen.getByRole('button', { name: 'Trigger test error' }));

  expect(screen.getByRole('alert')).toHaveTextContent('Could not display the weather result.');
  expect(screen.queryByText('Weather result')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Saved locations' })).toBeInTheDocument();
  expect(consoleError).toHaveBeenCalledWith(
    'Weather result failed to render.',
    expect.any(Error),
    expect.any(String),
  );

  await user.click(screen.getByRole('button', { name: 'Try again' }));

  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(screen.getByText('Weather result')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Trigger test error' })).toBeInTheDocument();
});
