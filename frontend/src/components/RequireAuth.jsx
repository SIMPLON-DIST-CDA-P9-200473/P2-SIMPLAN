import { Navigate, Outlet } from 'react-router-dom';
import { useMe } from '@/api/users';

export default function RequireAuth() {
  const { data: user, isPending } = useMe();

  if (isPending) return <p>Chargement…</p>;
  if (!user) return <Navigate to="/connexion" replace />;

  return <Outlet />;
}
