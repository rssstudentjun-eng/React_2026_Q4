import type { CharacterType } from '../../../src/pages/types.ts';
import { Link, useLocation } from 'react-router';
import s from '../Character.module.scss';

type CharacterItemProps = {
  character: CharacterType;
};

export const CharacterItem = ({ character }: CharacterItemProps) => {
  const { search } = useLocation();
  return (
    <p className={s.characterItem}>
      <Link to={{ pathname: `/character/${character.id}`, search }}>{character.name}</Link>
    </p>
  );
};
