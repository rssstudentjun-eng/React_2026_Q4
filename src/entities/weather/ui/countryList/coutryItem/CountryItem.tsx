import type { SavedLocation } from '../../../api/types.ts';
import { Button } from '../../../../../shared/ui/button/Button.tsx';
import s from '../CountryList.module.scss';

type CountryItemProps = {
  location: SavedLocation;
  onRemove: (id: string) => void;
};

export function CountryItem({ location, onRemove }: CountryItemProps) {
  const tempC = location.weather?.tempC;
  const isImperial = location.units === 'imperial';

  return (
    <li className={s.countryItem}>
      <p>City: {location.name}</p>
      {tempC !== undefined && (
        <p>
          Temperature: {(isImperial ? (tempC * 9) / 5 + 32 : tempC).toFixed(1)}
          {isImperial ? ' °F' : ' °C'}
        </p>
      )}
      <Button
        type="button"
        aria-label={`Delete ${location.name}`}
        onClick={() => onRemove(location.id)}
      >
        Delete
      </Button>
    </li>
  );
}
