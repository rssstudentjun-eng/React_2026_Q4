import { render, screen, within } from '@testing-library/react';
import { App } from './App';
import { Provider } from 'react-redux';
import { store } from './store';
import { ThemeProvider } from './views/header/theme/theme-provider/ThemeProvider.tsx';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  it('renders the product list', () => {
    render(
      <Provider store={store}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </Provider>,
    );
    const productsList = screen.getByRole('list', { name: 'Products' });
    expect(productsList).toBeInTheDocument();
    expect(within(productsList).getAllByRole('listitem').length).toBeGreaterThan(0);
    expect(screen.getByRole('list', { name: 'Products' })).toBeInTheDocument();
  });
});
