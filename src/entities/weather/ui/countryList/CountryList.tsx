import type { SavedLocation } from '../../api/types.ts';
import { CountryItem } from './countryItem/CountryItem.tsx';
import s from './CountryList.module.scss';

type CountryListProps = {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
};

export function CountryList({ locations, onRemove }: CountryListProps) {
  return (
    <section aria-labelledby="saved-locations-heading">
      <h2 id="saved-locations-heading">Saved locations</h2>
      <ul className={s.countryList}>
        {locations.map((location) => (
          <CountryItem key={location.id} location={location} onRemove={onRemove} />
        ))}
      </ul>
    </section>
  );
}
