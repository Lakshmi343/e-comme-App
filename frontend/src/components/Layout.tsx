import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {!isAdminPage && <Navbar />}
      <main className="flex-1">
        {children}
      </main>
      {!isAdminPage && <Footer />}
      {!isAdminPage && <CartDrawer />}
    </div>
  );
}
