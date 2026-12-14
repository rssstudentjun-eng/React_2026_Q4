import type { SavedLocation } from '../../../api/types.ts';
import { Button } from '../../../../../shared/ui/button/Button.tsx';
import s from '../CountryList.module.scss';
import buttonStyles from '../../SearchForm.module.scss';
import type { Dispatch } from 'react';
import type { SavedLocationsAction } from '../../../model/savedLocationsReducer.ts';
import { useLocationRefresh } from '../../../model/useLocationRefresh.ts';

type CountryItemProps = {
  location: SavedLocation;
  onRemove: (id: string) => void;
  dispatch: Dispatch<SavedLocationsAction>;
};

export function CountryItem({ location, onRemove, dispatch }: CountryItemProps) {
  useLocationRefresh(location, dispatch);
  const tempC = location.weather?.tempC;
  const isImperial = location.units === 'imperial';

  const temperature = tempC === undefined ? undefined : isImperial ? (tempC * 9) / 5 + 32 : tempC;
  const unit = isImperial ? '°F' : '°C';

  return (
    <li className={s.countryItem}>
      <p className={s.cityTitle}>City: {location.name}</p>
      {temperature !== undefined && (
        <p className={s.cityTemp}>
          Temperature: {temperature.toFixed(1)} {unit}
        </p>
      )}
      <Button
        className={buttonStyles.inputBtn}
        type="button"
        aria-label={`Delete ${location.name}`}
        onClick={() => onRemove(location.id)}
      >
        Delete
      </Button>
      <Button
        className={buttonStyles.inputBtn}
        type="button"
        disabled={location.status === 'loading'}
        onClick={() => dispatch({ type: 'refreshStarted', id: location.id })}
      >
        Refresh
      </Button>

      {location.status === 'loading' && <p>Updating weather…</p>}
      {location.status === 'error' && <p>{location.error}</p>}
    </li>
  );
}
