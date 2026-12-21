import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { userEvent } from '@testing-library/user-event/dist/cjs/setup/index.js';
import { AppRoutes } from './AppRoutes.tsx';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).

describe('App routing', () => {
  it('opens About from the shared menu', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/unknown']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: '404: Page Not Found' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'About' }));

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'RS School React Course' })).toBeInTheDocument();
  });
});
