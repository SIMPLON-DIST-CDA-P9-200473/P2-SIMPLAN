import { createBrowserRouter } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import AuthPage from '@/pages/AuthPage';
import NotFound from '@/pages/NotFound';
import Legal from '@/pages/Legal';
import Privacy from '@/pages/Privacy';
import Contact from '@/pages/Contact';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/auth', element: <AuthPage /> },
      { path: '/forgotpassword', element: <AuthPage /> },
      { path: '*', element: <NotFound /> },
      { path: '/legal', element: <Legal /> },
      { path: '/privacy', element: <Privacy /> },
      { path: '/contact', element: <Contact /> },
    ],
  },
]);
