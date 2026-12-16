import { Link } from 'react-router-dom';
import logo from '@/lib/simplan..svg';

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-zinc-200 p-6">
      <Link to="/">
        <img src={logo} alt="Simplan" width="120" height="26" />
      </Link>

      <Link
        to="/connexion"
        className="rounded-lg border-2 border-black px-4 py-2 font-semibold text-black"
      >
        Se connecter
      </Link>
    </header>
  );
}
