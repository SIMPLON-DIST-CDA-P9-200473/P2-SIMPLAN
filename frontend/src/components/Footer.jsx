import { Link } from 'react-router-dom';

export default function Footer() {
  const point = () => {
    return <span className="text-sm text-zinc-500"> • </span>;
  };
  return (
    <footer className="flex items-center justify-center gap-4 border-t border-zinc-200 px-6 py-3">
      <Link to="/legal" className="text-sm text-zinc-500 hover:text-black">
        Mentions légales
      </Link>
      {point()}
      <Link to="/privacy" className="text-sm text-zinc-500 hover:text-black">
        Politique de confidentialité
      </Link>
      {point()}
      <Link to="/contact" className="text-sm text-zinc-500 hover:text-black">
        Contact
      </Link>
      {point()}
      <span className="text-sm text-zinc-500"> Simplan © 2026 </span>
    </footer>
  );
}
