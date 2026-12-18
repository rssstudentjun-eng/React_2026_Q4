import { useParams } from 'react-router';

export const CharacterDetails = () => {
  const { id } = useParams();

  console.log(`Character: ${id}`);

  return <p>Character ID: {id}</p>;
};
