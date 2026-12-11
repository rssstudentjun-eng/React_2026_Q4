import { expect, it } from 'vitest';
import type { SavedLocation } from '../api/types.ts';
import { savedLocationsReducer } from './savedLocationsReducer.ts';

const tbilisi: SavedLocation = {
  id: 'tbilisi',
  name: 'Tbilisi',
  latitude: 41.72,
  longitude: 44.83,
  units: 'metric',
  status: 'idle',
};

const batumi: SavedLocation = {
  id: 'batumi',
  name: 'Batumi',
  latitude: 41.65,
  longitude: 41.64,
  units: 'imperial',
  status: 'idle',
};

const loadingBatumi: SavedLocation = { ...batumi, status: 'loading' };
const weather = { tempC: 15, code: 3, fetchedAt: 1_000 };

it('adds a city and keeps the existing city', () => {
  const result = savedLocationsReducer([tbilisi], {
    type: 'added',
    location: batumi,
  });

  expect(result).toEqual([tbilisi, batumi]);
});

it('removes only the selected city', () => {
  const result = savedLocationsReducer([tbilisi, batumi], {
    type: 'removed',
    id: batumi.id,
  });

  expect(result).toEqual([tbilisi]);
});

it('starts loading only for the selected city and clears its previous error', () => {
  const failedBatumi: SavedLocation = {
    ...batumi,
    status: 'error',
    error: 'Offline',
  };

  const result = savedLocationsReducer([tbilisi, failedBatumi], {
    type: 'refreshStarted',
    id: batumi.id,
  });

  expect(result).toStrictEqual([tbilisi, { ...loadingBatumi, error: undefined }]);
  expect(failedBatumi.status).toBe('error');
});

it('stores refreshed weather for the selected city', () => {
  const result = savedLocationsReducer([tbilisi, loadingBatumi], {
    type: 'refreshSucceeded',
    id: batumi.id,
    weather,
  });

  expect(result).toEqual([tbilisi, { ...batumi, status: 'success', weather }]);
});

it('stores a refresh error and keeps the previous weather', () => {
  const result = savedLocationsReducer([tbilisi, { ...loadingBatumi, weather }], {
    type: 'refreshFailed',
    id: batumi.id,
    error: 'Offline',
  });

  expect(result).toEqual([tbilisi, { ...batumi, status: 'error', weather, error: 'Offline' }]);
});

it('does not restore a city when its refresh finishes after removal', () => {
  const remaining = savedLocationsReducer([tbilisi, loadingBatumi], {
    type: 'removed',
    id: batumi.id,
  });

  const result = savedLocationsReducer(remaining, {
    type: 'refreshSucceeded',
    id: batumi.id,
    weather,
  });

  expect(result).toEqual([tbilisi]);
});
