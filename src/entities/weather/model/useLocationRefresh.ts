import { useEffect, type Dispatch } from 'react';
import type { SavedLocation } from '../api/types.ts';
import { getWeatherByCoordinates } from '../api/weatherApi.ts';
import type { SavedLocationsAction } from './savedLocationsReducer.ts';

export function useLocationRefresh(
  location: SavedLocation,
  dispatch: Dispatch<SavedLocationsAction>,
) {
  const { id, latitude, longitude, units, status } = location;

  useEffect(() => {
    if (status !== 'loading') return;

    const controller = new AbortController();

    async function refresh() {
      try {
        const forecast = await getWeatherByCoordinates(
          latitude,
          longitude,
          units,
          controller.signal,
        );
        if (controller.signal.aborted) return;

        const temperature = forecast.current.temperature_2m;
        const tempC = units === 'imperial' ? ((temperature - 32) * 5) / 9 : temperature;

        dispatch({
          type: 'refreshSucceeded',
          id,
          weather: {
            tempC,
            code: forecast.current.weather_code,
            fetchedAt: Date.now(),
          },
        });
      } catch {
        if (controller.signal.aborted) return;

        dispatch({
          type: 'refreshFailed',
          id,
          error: 'Could not update weather. Please try again.',
        });
      }
    }

    void refresh();
    return () => controller.abort();
  }, [dispatch, id, latitude, longitude, status, units]);
}
