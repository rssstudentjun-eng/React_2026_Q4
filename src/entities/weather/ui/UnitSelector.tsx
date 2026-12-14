import type { Units } from '../api/types.ts';
import s from './SearchForm.module.scss';

type UnitsSelectorProps = {
  units: Units;
  onUnitsChange: (units: Units) => void;
};

export function UnitsSelector({ units, onUnitsChange }: UnitsSelectorProps) {
  return (
    <div className={s.unitOptions}>
      <label className={s.unitOption}>
        <input
          type="radio"
          name="units"
          value="metric"
          checked={units === 'metric'}
          onChange={() => onUnitsChange('metric')}
        />
        <span className={s.unitButton}>°C</span>
      </label>

      <label className={s.unitOption}>
        <input
          type="radio"
          name="units"
          value="imperial"
          checked={units === 'imperial'}
          onChange={() => onUnitsChange('imperial')}
        />
        <span className={s.unitButton}>°F</span>
      </label>
    </div>
  );
}
