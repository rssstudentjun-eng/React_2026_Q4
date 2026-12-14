import s from './App.module.scss';
import styleBtn from '/src/entities/weather/ui/SearchForm.module.scss';
import { savedLocationsReducer } from './entities/weather/model/savedLocationsReducer.ts';
import { toSavedLocation } from './entities/weather/model/toSavedLocation.ts';
import { useWeatherSearch } from './entities/weather/model/useWeatherSearch.ts';
import { CountryList } from './entities/weather/ui/countryList/CountryList.tsx';
import { SearchForm } from './entities/weather/ui/SearchForm.tsx';
import { Button } from './shared/ui/button/Button.tsx';
import { useLocalStorage } from './shared/hooks/useLocalStorage.ts';
import { WeatherResult } from './entities/weather/ui/WeatherResult.tsx';

export function App() {
  const { search, result, isLoading, error } = useWeatherSearch();

  const [savedLocations, dispatch] = useLocalStorage(
    'weather-dashboard:saved-locations',
    savedLocationsReducer,
    [],
  );

  const locationToSave = result ? toSavedLocation(result) : null;

  const isSaved =
    locationToSave !== null && savedLocations.some((location) => location.id === locationToSave.id);

  function removeLocation(id: string) {
    dispatch({ type: 'removed', id });
  }

  function toggleSavedLocation() {
    if (!locationToSave) return;

    if (isSaved) {
      removeLocation(locationToSave.id);
    } else {
      dispatch({ type: 'added', location: locationToSave });
    }
  }

  return (
    <main className={s.main}>
      <h1 className={s.title}>Weather Dashboard</h1>
      <SearchForm onSearch={search} />
      <WeatherResult result={result} isLoading={isLoading} error={error}>
        {locationToSave && (
          <Button
            className={`${styleBtn.inputBtn} ${styleBtn.refreshBtn}`}
            type="button"
            onClick={toggleSavedLocation}
          >
            {isSaved ? 'Delete' : 'Save'}
          </Button>
        )}
      </WeatherResult>
      <CountryList locations={savedLocations} onRemove={removeLocation} dispatch={dispatch} />
    </main>
  );
}
