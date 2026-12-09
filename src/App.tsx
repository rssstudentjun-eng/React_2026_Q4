import { useEffect, useState } from 'react';
import s from './App.module.scss';
import { getWeatherForecast } from './entities/weather/api/weatherApi.ts';
import { OutputField } from './entities/weather/ui/OutputField.tsx';
import { SearchForm, type Units } from './entities/weather/ui/SearchForm.tsx';

type SearchRequest = { city: string; units: Units };
type Forecast = Awaited<ReturnType<typeof getWeatherForecast>>;

export function App() {
  const [searchRequest, setSearchRequest] = useState<SearchRequest | null>(null);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const submitValue = (city: string, units: Units) => {
    setForecast(null);
    setError('');
    setIsLoading(true);
    setSearchRequest({ city, units });
  };

  useEffect(() => {
    if (!searchRequest) return;

    const { city, units } = searchRequest;
    let ignore = false;

    async function loadWeather() {
      try {
        const data = await getWeatherForecast(city, units);
        if (!ignore) setForecast(data);
      } catch {
        if (!ignore) setError('Failed to load weather data. Please try again.');
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    void loadWeather();
    return () => {
      ignore = true;
    };
  }, [searchRequest]);

  return (
    <main className={s.main}>
      <h1>Weather Dashboard</h1>
      <SearchForm onSearch={submitValue} />
      <OutputField
        isLoading={isLoading}
        error={error}
        forecast={forecast}
        city={searchRequest?.city}
      />
    </main>
  );
}
