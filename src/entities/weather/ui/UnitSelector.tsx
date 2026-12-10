import type { Units } from '../api/types.ts';

type UnitsSelectorProps = {
  units: Units;
  onUnitsChange: (newUnits: Units) => void;
};

export function UnitsSelector({ units, onUnitsChange }: UnitsSelectorProps) {
  return (
    <fieldset>
      <legend>Temperature units</legend>

      <label>
        <input
          type="radio"
          name="units"
          value="metric"
          checked={units === 'metric'}
          onChange={() => onUnitsChange('metric')}
        />
        °C
      </label>

      <label>
        <input
          type="radio"
          name="units"
          value="imperial"
          checked={units === 'imperial'}
          onChange={() => onUnitsChange('imperial')}
        />
        °F
      </label>
    </fieldset>
  );
}
