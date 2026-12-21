import { Route, Routes } from 'react-router';
import { CharacterDetails } from '../views/characters/character-details/CharacterDetails.tsx';
import { App } from './App.tsx';
import { About } from './pages/About.tsx';
import { Catalog } from './pages/Catalog.tsx';
import { NotFound } from './pages/NotFound.tsx';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<App />}>
        <Route path="/" element={<Catalog />}>
          <Route path="character/:id" element={<CharacterDetails />} />
        </Route>
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};
