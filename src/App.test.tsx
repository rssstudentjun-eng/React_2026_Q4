import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from './App.tsx';
import type { SavedLocation } from './entities/weather/api/types.ts';

const storageKey = 'weather-dashboard:saved-locations';
const fetchMock = vi.fn<typeof fetch>();

const tbilisi = { name: 'Tbilisi', latitude: 41.72, longitude: 44.83 };
const batumi = { name: 'Batumi', latitude: 41.65, longitude: 41.64 };

const savedLocations: SavedLocation[] = [
  {
    ...tbilisi,
    id: 'tbilisi',
    units: 'metric',
    status: 'success',
    weather: { tempC: 12, code: 0, fetchedAt: 1_000 },
  },
  {
    ...batumi,
    id: 'batumi',
    units: 'imperial',
    status: 'success',
    weather: { tempC: 15, code: 3, fetchedAt: 1_000 },
  },
];

function weatherResponse(temperature: number, unit: '°C' | '°F') {
  return Response.json({
    current: { temperature_2m: temperature, weather_code: 0 },
    current_units: { temperature_2m: unit },
  });
}

function holdNextResponse() {
  let resolve!: (response: Response) => void;
  const pendingResponse = new Promise<Response>((finish) => {
    resolve = finish;
  });

  fetchMock.mockReturnValueOnce(pendingResponse);
  return resolve;
}

async function searchCity(user: ReturnType<typeof userEvent.setup>, city: string) {
  await user.type(screen.getByRole('textbox'), city);
  await user.click(screen.getByRole('button', { name: 'Search' }));
}

beforeEach(() => {
  localStorage.clear();
  fetchMock.mockReset();
  fetchMock.mockRejectedValue(new Error('Unexpected fetch call'));
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it('searches in Fahrenheit, shows loading, and ignores an identical pending search', async () => {
  const user = userEvent.setup();
  fetchMock.mockResolvedValueOnce(Response.json({ results: [batumi] }));
  const finishForecast = holdNextResponse();

  render(<App />);
  await user.click(screen.getByRole('radio', { name: '°F' }));
  await searchCity(user, 'Batumi');

  expect(screen.getByText('Loading weather…')).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(String(fetchMock.mock.calls[1]?.[0])).toContain('temperature_unit=fahrenheit');

  await searchCity(user, 'Batumi');
  expect(fetchMock).toHaveBeenCalledTimes(2);

  finishForecast(weatherResponse(59, '°F'));

  expect(await screen.findByText('Temperature: 59 °F')).toBeInTheDocument();
  expect(screen.queryByText('Loading weather…')).not.toBeInTheDocument();
});

it('shows an error when the city was not found', async () => {
  const user = userEvent.setup();
  fetchMock.mockResolvedValueOnce(Response.json({ results: [] }));

  render(<App />);
  await searchCity(user, 'Unknown city');

  expect(await screen.findByText('City not found.')).toBeInTheDocument();
  expect(screen.queryByText('Loading weather…')).not.toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('saves the search result and removes it from the saved list', async () => {
  const user = userEvent.setup();
  fetchMock
    .mockResolvedValueOnce(Response.json({ results: [tbilisi] }))
    .mockResolvedValueOnce(weatherResponse(12, '°C'));

  render(<App />);
  await searchCity(user, 'Tbilisi');
  await user.click(await screen.findByRole('button', { name: 'Save' }));

  const list = within(screen.getByRole('list'));
  expect(list.getByText('City: Tbilisi')).toBeInTheDocument();

  await user.click(list.getByRole('button', { name: 'Delete Tbilisi' }));

  expect(list.queryByText('City: Tbilisi')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
});

it('refreshes only the selected city in its saved units', async () => {
  const user = userEvent.setup();
  localStorage.setItem(storageKey, JSON.stringify(savedLocations));
  const finishRefresh = holdNextResponse();

  render(<App />);
  const list = within(screen.getByRole('list'));
  const [tbilisiRow, batumiRow] = list.getAllByRole('listitem');
  const tbilisiItem = within(tbilisiRow);
  const batumiItem = within(batumiRow);

  await user.click(batumiItem.getByRole('button', { name: 'Refresh' }));

  expect(batumiItem.getByText('Updating weather…')).toBeInTheDocument();
  expect(batumiItem.getByRole('button', { name: 'Refresh' })).toBeDisabled();
  expect(tbilisiItem.queryByText('Updating weather…')).not.toBeInTheDocument();

  expect(fetchMock).toHaveBeenCalledTimes(1);
  const requestUrl = new URL(String(fetchMock.mock.calls[0]?.[0]));
  expect(requestUrl.pathname).toBe('/v1/forecast');
  expect(requestUrl.searchParams.get('latitude')).toBe(String(batumi.latitude));
  expect(requestUrl.searchParams.get('longitude')).toBe(String(batumi.longitude));
  expect(requestUrl.searchParams.get('temperature_unit')).toBe('fahrenheit');

  finishRefresh(weatherResponse(68, '°F'));

  expect(await batumiItem.findByText('Temperature: 68.0 °F')).toBeInTheDocument();
  expect(tbilisiItem.getByText('Temperature: 12.0 °C')).toBeInTheDocument();
  expect(batumiItem.getByRole('button', { name: 'Refresh' })).toBeEnabled();
});

it('shows a refresh error and lets the user retry', async () => {
  const user = userEvent.setup();
  localStorage.setItem(storageKey, JSON.stringify(savedLocations));
  fetchMock.mockResolvedValueOnce(new Response(null, { status: 503 }));

  render(<App />);
  const [, batumiRow] = within(screen.getByRole('list')).getAllByRole('listitem');
  const batumiItem = within(batumiRow);

  await user.click(batumiItem.getByRole('button', { name: 'Refresh' }));

  expect(
    await batumiItem.findByText('Could not update weather. Please try again.'),
  ).toBeInTheDocument();
  expect(batumiItem.getByText('Temperature: 59.0 °F')).toBeInTheDocument();
  expect(batumiItem.getByRole('button', { name: 'Refresh' })).toBeEnabled();
});
