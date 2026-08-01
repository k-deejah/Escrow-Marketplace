import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/layout/Layout';

// Lazy-loaded pages
const HomePage        = lazy(() => import('./pages/HomePage'));
const MarketplacePage = lazy(() => import('./pages/MarketplacePage'));
const ProductDetail   = lazy(() => import('./pages/ProductDetailPage'));
const LoginPage       = lazy(() => import('./pages/LoginPage'));
const RegisterPage    = lazy(() => import('./pages/RegisterPage'));
const DashboardPage   = lazy(() => import('./pages/DashboardPage'));
const TransactionsPage= lazy(() => import('./pages/TransactionsPage'));
const ProfilePage     = lazy(() => import('./pages/ProfilePage'));
const SellPage        = lazy(() => import('./pages/SellPage'));
const CheckoutPage    = lazy(() => import('./pages/CheckoutPage'));
const HowItWorksPage  = lazy(() => import('./pages/HowItWorksPage'));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'));
const WishlistPage    = lazy(() => import('./pages/WishlistPage'));
const NotFoundPage    = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-primary rounded-full animate-spin" />
        <p className="text-sm text-gray-400">Loading…</p>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: window.location.pathname }} replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          {/* Public */}
          <Route index element={<HomePage />} />
          <Route path="marketplace" element={<MarketplacePage />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="how-it-works" element={<HowItWorksPage />} />
          <Route path="profile/:id?" element={<ProfilePage />} />

          {/* Auth */}
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />

          {/* Protected */}
          <Route path="dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="dashboard/transactions" element={<ProtectedRoute><TransactionsPage /></ProtectedRoute>} />
          <Route path="dashboard/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
          <Route path="dashboard/wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
          <Route path="dashboard/listings" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="sell" element={<ProtectedRoute><SellPage /></ProtectedRoute>} />
          <Route path="checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />

          {/* Catch-all */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
