import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacterById, getCharacters } from '../entities/api/api.ts';
import { AppRoutes } from './AppRoutes.tsx';
import type { CharactersResponse } from './pages/types.ts';

vi.mock('../entities/api/api.ts', () => ({
  getCharacters: vi.fn(),
  getCharacterById: vi.fn(),
}));

function makePage(id: number, name: string): CharactersResponse {
  return {
    info: { pages: 3 },
    results: [
      {
        id,
        name,
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'Male',
        origin: { name: 'Earth', url: '' },
        location: { name: 'Earth', url: '' },
        image: '/test-character.png',
        episode: [],
        url: '',
        created: '',
      },
    ],
  };
}

const pages = new Map([
  [1, makePage(1, 'Summer Smith')],
  [2, makePage(2, 'Rick Sanchez')],
  [3, makePage(3, 'Morty Smith')],
]);

function CurrentQuery() {
  const { search } = useLocation();

  return <output aria-label="Current query">{search}</output>;
}

function renderCatalogAt(url: string) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <AppRoutes />
      <CurrentQuery />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.mocked(getCharacters).mockImplementation((page) => {
    const response = pages.get(page);

    if (!response) {
      return Promise.reject(new Error(`Unexpected page: ${page}`));
    }

    return Promise.resolve(response);
  });
});

describe('Catalog pagination', () => {
  it('updates the URL and character list when Next is clicked', async () => {
    const user = userEvent.setup();

    renderCatalogAt('/?page=2');

    expect(await screen.findByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByLabelText('Current query')).toHaveTextContent('?page=2');

    await user.click(screen.getByRole('button', { name: 'Next' }));

    expect(await screen.findByRole('link', { name: 'Morty Smith' })).toBeInTheDocument();
    expect(screen.getByLabelText('Current query')).toHaveTextContent('?page=3');
    expect(screen.queryByRole('link', { name: 'Rick Sanchez' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });

  it('disables Previous on the first page', async () => {
    renderCatalogAt('/?page=1');

    expect(await screen.findByRole('button', { name: 'Previous' })).toBeDisabled();
  });

  it('opens and closes character details without losing the catalog page', async () => {
    const user = userEvent.setup();
    const [rick] = makePage(2, 'Rick Sanchez').results;

    vi.mocked(getCharacterById).mockResolvedValueOnce(rick);

    renderCatalogAt('/?page=2');

    await user.click(await screen.findByRole('link', { name: 'Rick Sanchez' }));

    expect(await screen.findByText('Species: Human')).toBeInTheDocument();
    expect(getCharacterById).toHaveBeenCalledWith('2');
    expect(screen.getByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Close Card' }));

    expect(screen.queryByText('Species: Human')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByLabelText('Current query')).toHaveTextContent('?page=2');
  });
});

it('resets pagination and loads search results when a name is submitted', async () => {
  const user = userEvent.setup();

  renderCatalogAt('/?page=3');
  expect(await screen.findByRole('link', { name: 'Morty Smith' })).toBeInTheDocument();

  vi.mocked(getCharacters).mockResolvedValueOnce(makePage(2, 'Rick Sanchez'));

  await user.type(screen.getByPlaceholderText('Search characters...'), 'rick');
  await user.click(screen.getByRole('button', { name: 'Search' }));

  expect(await screen.findByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
  expect(screen.getByLabelText('Current query')).toHaveTextContent('?page=1&search=rick');
  expect(getCharacters).toHaveBeenLastCalledWith(1, 'rick');
});
