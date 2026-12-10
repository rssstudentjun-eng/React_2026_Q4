import type { CoordinateDataType, Units, WeatherForecastResponseType } from './types.ts';

export async function getWeatherForecast(cityTitle: string, units: Units) {
  const cityParams = new URLSearchParams({ name: cityTitle, count: '1' });
  const coordinateResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?${cityParams}`,
  );

  if (!coordinateResponse.ok) {
    throw new Error('Failed to search for the city.');
  }

  const coordinates: CoordinateDataType = await coordinateResponse.json();
  const location = coordinates.results?.[0];

  if (!location) {
    throw new Error('City not found.');
  }

  const forecastParams = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: units === 'imperial' ? 'fahrenheit' : 'celsius',
  });

  const forecastResponse = await fetch(`https://api.open-meteo.com/v1/forecast?${forecastParams}`);

  if (!forecastResponse.ok) {
    throw new Error('Failed to load the weather forecast.');
  }

  const forecast: WeatherForecastResponseType = await forecastResponse.json();

  return { location, forecast, units, fetchedAt: Date.now() };
}
