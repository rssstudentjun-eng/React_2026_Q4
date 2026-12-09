import type { WeatherForecastResponseType } from '../api/types.ts';

type OutputFieldProps = {
  isLoading: boolean;
  error: string;
  forecast: WeatherForecastResponseType | null;
  city?: string;
};

export const OutputField = ({ isLoading, error, forecast, city }: OutputFieldProps) => {
  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {forecast && (
        <p>
          City: {city}
          Temperature: {forecast.current.temperature_2m} {forecast.current_units.temperature_2m}
        </p>
      )}
    </div>
  );
};
