import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

const noFooterRoutes = ['/login', '/register', '/forgot-password'];
const noNavRoutes: string[] = [];

export function Layout() {
  const { pathname } = useLocation();
  const showFooter = !noFooterRoutes.some(r => pathname.startsWith(r));
  const showNav = !noNavRoutes.some(r => pathname.startsWith(r));

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {showNav && <Navbar />}
      <main className={`flex-1 ${showNav ? 'pt-16' : ''}`} id="main-content">
        <Outlet />
      </main>
      {showFooter && <Footer />}
    </div>
  );
}
