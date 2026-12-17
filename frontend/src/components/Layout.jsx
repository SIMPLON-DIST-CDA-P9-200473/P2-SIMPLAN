import { Outlet } from 'react-router-dom';
import Header from './Header';

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#faf9f6]">
      <Header />
      <Outlet />
    </div>
  );
}
