import { Link, useLocation, useParams } from 'react-router';
import s from '../Character.module.scss';
import { getCharacterById } from '../../../entities/api/api.ts';
import { useEffect, useState } from 'react';
import type { CharacterType } from '../../../src/pages/types.ts';

export const CharacterDetails = () => {
  const { id } = useParams();

  const { search } = useLocation();

  const [character, setCharacter] = useState<CharacterType | null>(null);

  useEffect(() => {
    if (!id) return;

    let ignore = false;

    async function loadCharacter(characterId: string) {
      try {
        const data = await getCharacterById(characterId);
        if (!ignore) setCharacter(data);
      } catch (error) {
        if (!ignore) console.error('Error fetching character:', error);
      }
    }

    void loadCharacter(id);

    return () => {
      ignore = true;
    };
  }, [id]);

  if (!character || String(character.id) !== id) {
    return <p>Loading…</p>;
  }

  return (
    <div className={s.itemCard}>
      <button className={s.inputBtn}>
        <Link to={{ pathname: '/', search }}>Close Card</Link>
      </button>
      <p>Name: {character.name}</p>
      <p>Species: {character.species}</p>
      <img src={character.image} alt={character.name} />
    </div>
  );
};
