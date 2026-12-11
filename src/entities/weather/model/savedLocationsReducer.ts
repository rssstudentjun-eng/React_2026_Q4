import type { SavedLocation } from '../api/types.ts';

type Weather = NonNullable<SavedLocation['weather']>;

export type SavedLocationsAction =
  | { type: 'added'; location: SavedLocation }
  | { type: 'removed'; id: string }
  | { type: 'refreshStarted'; id: string }
  | { type: 'refreshSucceeded'; id: string; weather: Weather }
  | { type: 'refreshFailed'; id: string; error: string };

export function savedLocationsReducer(
  locations: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'added':
      return [...locations, action.location];

    case 'removed':
      return locations.filter((location) => location.id !== action.id);

    case 'refreshStarted':
      return locations.map((location) =>
        location.id === action.id ? { ...location, status: 'loading', error: undefined } : location,
      );

    case 'refreshSucceeded':
      return locations.map((location) =>
        location.id === action.id
          ? { ...location, status: 'success', weather: action.weather, error: undefined }
          : location,
      );

    case 'refreshFailed':
      return locations.map((location) =>
        location.id === action.id
          ? { ...location, status: 'error', error: action.error }
          : location,
      );
  }
}
