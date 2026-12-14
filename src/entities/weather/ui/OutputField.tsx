import type { WeatherForecastResponseType } from '../api/types.ts';
import s from './OutputField.module.scss';

type OutputFieldProps = {
  isLoading: boolean;
  error: string;
  forecast: WeatherForecastResponseType | null;
  city: string | undefined;
};

export function OutputField({ isLoading, error, forecast, city }: OutputFieldProps) {
  if (isLoading) return <p className={s.outputFieldLoading}>Loading weather…</p>;
  if (error) return <p className={s.outputFieldError}>{error}</p>;
  if (!forecast) return null;

  return (
    <div className={s.outputField}>
      <p className={s.outputFieldCity}>City: {city}</p>
      <p className={s.outputFieldTemp}>
        Temperature: {forecast.current.temperature_2m} {forecast.current_units.temperature_2m}
      </p>
    </div>
  );
}
