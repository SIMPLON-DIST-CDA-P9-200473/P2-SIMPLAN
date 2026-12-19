import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#faf9f6]">
      <Header />
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
