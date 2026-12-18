import type { CharacterType } from '../../../src/pages/types.ts';
import { Link, useLocation } from 'react-router';

type CharacterItemProps = {
  character: CharacterType;
};

export const CharacterItem = ({ character }: CharacterItemProps) => {
  const { search } = useLocation();

  return (
    <p>
      <Link
        onClick={() => {
          console.log(`Character ${character.name} clicked`);
        }}
        to={{ pathname: `/character/${character.id}`, search }}
      >
        {' '}
        {character.name}
      </Link>
    </p>
  );
};
