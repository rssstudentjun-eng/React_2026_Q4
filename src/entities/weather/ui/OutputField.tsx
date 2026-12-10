import type { WeatherForecastResponseType } from '../api/types.ts';

type OutputFieldProps = {
  isLoading: boolean;
  error: string;
  forecast: WeatherForecastResponseType | null;
  city: string | undefined;
};

export function OutputField({ isLoading, error, forecast, city }: OutputFieldProps) {
  if (isLoading) return <p>Loading weather…</p>;
  if (error) return <p>{error}</p>;
  if (!forecast) return null;

  return (
    <div>
      <p>City: {city}</p>
      <p>
        Temperature: {forecast.current.temperature_2m} {forecast.current_units.temperature_2m}
      </p>
    </div>
  );
}
