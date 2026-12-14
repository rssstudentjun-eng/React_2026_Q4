import type { CoordinateDataType, Units, WeatherForecastResponseType } from './types.ts';

export async function getWeatherForecast(cityTitle: string, units: Units) {
  const params = new URLSearchParams({ name: cityTitle, count: '1' });
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);

  if (!response.ok) {
    throw new Error('Failed to search for the city.');
  }

  const data: CoordinateDataType = await response.json();
  const location = data.results?.[0];

  if (!location) {
    throw new Error('City not found.');
  }

  const forecast = await getWeatherByCoordinates(location.latitude, location.longitude, units);

  return { location, forecast, units, fetchedAt: Date.now() };
}

export async function getWeatherByCoordinates(
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<WeatherForecastResponseType> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: units === 'imperial' ? 'fahrenheit' : 'celsius',
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
    signal: signal ?? null,
  });

  if (!response.ok) {
    throw new Error('Failed to load the weather forecast.');
  }

  return response.json();
}
