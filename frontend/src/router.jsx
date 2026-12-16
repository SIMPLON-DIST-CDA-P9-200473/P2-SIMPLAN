import { createBrowserRouter } from 'react-router-dom';
import Home from '@/pages/Home';
import Inscription from '@/pages/Inscription';
import Connexion from '@/pages/Connexion';
import NotFound from '@/pages/NotFound';

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/inscription', element: <Inscription /> },
  { path: '/connexion', element: <Connexion /> },
  { path: '*', element: <NotFound /> },
]);
