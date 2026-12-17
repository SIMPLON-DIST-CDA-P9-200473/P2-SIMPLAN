import { Link } from 'react-router-dom';
import { useLogout, useMe } from '@/api/users';
import logo from '@/lib/simplan..svg';

const buttonClass = 'rounded-lg border-2 border-black px-4 py-2 font-semibold text-black';

export default function Header() {
  const { data: user, isPending } = useMe();
  const logout = useLogout();

  return (
    <header className="flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-3">
      <Link to="/">
        <img src={logo} alt="Simplan" width="120" height="26" />
      </Link>

      {/* Rien pendant le chargement, sinon « Se connecter » clignote à chaque F5 */}
      {!isPending && !user && (
        <Link to="/auth" className={buttonClass}>
          Se connecter
        </Link>
      )}

      {user && (
        <div className="flex items-center gap-4">
          <Link
            to="/profil"
            aria-label="Mon profil"
            title="Mon profil"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-black text-sm font-semibold text-white uppercase"
          >
            {user.firstName[0]}
            {user.lastName[0]}
          </Link>
          <button
            type="button"
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
            className={buttonClass}
          >
            Se déconnecter
          </button>
        </div>
      )}
    </header>
  );
}
