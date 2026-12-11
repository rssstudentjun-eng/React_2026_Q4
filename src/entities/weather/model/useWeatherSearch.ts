import { useEffect, useState } from 'react';
import type { Units } from '../api/types.ts';
import { getWeatherForecast } from '../api/weatherApi.ts';

type SearchRequest = { city: string; units: Units };
export type SearchResult = Awaited<ReturnType<typeof getWeatherForecast>>;

export function useWeatherSearch() {
  const [request, setRequest] = useState<SearchRequest | null>(null);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  function search(city: string, units: Units) {
    if (isLoading && request?.city === city && request.units === units) {
      return;
    }
    setResult(null);
    setError('');
    setIsLoading(true);
    setRequest({ city, units });
  }

  useEffect(() => {
    if (!request) return;
    const { city, units } = request;
    let ignore = false;

    async function loadWeather() {
      try {
        const data = await getWeatherForecast(city, units);
        if (!ignore) setResult(data);
      } catch (cause) {
        if (!ignore) {
          setError(cause instanceof Error ? cause.message : 'Failed to load weather.');
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    void loadWeather();

    return () => {
      ignore = true;
    };
  }, [request]);

  return { search, result, isLoading, error };
}
