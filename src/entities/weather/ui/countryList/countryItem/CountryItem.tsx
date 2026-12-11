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

  const temperature = tempC === undefined ? undefined : isImperial ? (tempC * 9) / 5 + 32 : tempC;
  const unit = isImperial ? '°F' : '°C';

  return (
    <li className={s.countryItem}>
      <p>City: {location.name}</p>
      {temperature !== undefined && (
        <p>
          Temperature: {temperature.toFixed(1)} {unit}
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
