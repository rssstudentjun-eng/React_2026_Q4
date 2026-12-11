import type { ReactNode } from 'react';
import { ErrorBoundary } from '../../../shared/ui/errorBoundary/ErrorBoundary.tsx';
import type { SearchResult } from '../model/useWeatherSearch.ts';
import { ErrorDemoButton } from './ErrorDemoButton.tsx';
import { OutputField } from './OutputField.tsx';

type WeatherResultProps = {
  result: SearchResult | null;
  isLoading: boolean;
  error: string;
  children: ReactNode;
};

export function WeatherResult({ result, isLoading, error, children }: WeatherResultProps) {
  return (
    <ErrorBoundary>
      <OutputField
        isLoading={isLoading}
        error={error}
        forecast={result?.forecast ?? null}
        city={result?.location.name}
      />
      {children}
      <ErrorDemoButton />
    </ErrorBoundary>
  );
}
