import { createBrowserRouter } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import AuthPage from '@/pages/AuthPage';
import NotFound from '@/pages/NotFound';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/auth', element: <AuthPage /> },
      { path: '/forgotpassword', element: <AuthPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
