import type { SavedLocation } from '../../api/types.ts';
import { CountryItem } from './countryItem/CountryItem.tsx';
import s from './CountryList.module.scss';
import type { Dispatch } from 'react';
import type { SavedLocationsAction } from '../../model/savedLocationsReducer.ts';

type CountryListProps = {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  dispatch: Dispatch<SavedLocationsAction>;
};

export function CountryList({ locations, onRemove, dispatch }: CountryListProps) {
  return (
    <section className={s.countryListWrapper} aria-labelledby="saved-locations-heading">
      <h2 className={s.countryListTitle} id="saved-locations-heading">
        Saved locations
      </h2>
      <ul className={s.countryList}>
        {locations.map((location) => (
          <CountryItem
            dispatch={dispatch}
            key={location.id}
            location={location}
            onRemove={onRemove}
          />
        ))}
      </ul>
    </section>
  );
}
