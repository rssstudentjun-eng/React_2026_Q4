import type { SavedLocation } from '../api/types.ts';
import type { SearchResult } from './useWeatherSearch.ts';

export function toSavedLocation(result: SearchResult): SavedLocation {
  const { location, forecast, units, fetchedAt } = result;
  const { name, latitude, longitude } = location;
  const temperature = forecast.current.temperature_2m;
  const tempC = units === 'imperial' ? ((temperature - 32) * 5) / 9 : temperature;

  return {
    id: `${latitude}:${longitude}:${units}`,
    name,
    latitude,
    longitude,
    units,
    weather: {
      tempC,
      code: forecast.current.weather_code,
      fetchedAt,
    },
    status: 'success',
  };
}
