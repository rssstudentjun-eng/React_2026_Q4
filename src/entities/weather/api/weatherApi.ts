import type { CoordinateDataType, WeatherForecastResponseType } from './types.ts';

export const getWeatherForecast = async (
  cityTitle: string,
  temperatureType: string,
): Promise<WeatherForecastResponseType> => {
  const cityParams = new URLSearchParams({
    name: cityTitle,
    count: '1',
  });

  const responseCoordinate = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?${cityParams}`,
  );

  if (!responseCoordinate.ok) {
    throw new Error('Failed to fetch weather forecast');
  }

  const data: CoordinateDataType = await responseCoordinate.json();

  const location = data.results?.[0];

  if (!location) throw new Error('Location not found');

  console.log(`Latitude: ${location?.latitude}, Longitude: ${location?.longitude}`);

  const temperatureUnit = temperatureType === 'imperial' ? 'fahrenheit' : 'celsius';

  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: temperatureUnit,
  });

  const responseForecast = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);

  if (!responseForecast.ok) {
    throw new Error('Failed to fetch weather forecast');
  }

  const forecast = await responseForecast.json();
  console.log(forecast);
  return forecast;
};
