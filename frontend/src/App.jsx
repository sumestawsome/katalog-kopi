import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CompareProvider } from './context/CompareContext';
import { ChatProvider } from './context/ChatContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import CatalogPage from './pages/public/CatalogPage';
import CoffeeDetailPage from './pages/public/CoffeeDetailPage';
import ComparisonPage from './pages/public/ComparisonPage';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminCoffeesPage from './pages/admin/AdminCoffeesPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CompareProvider>
          <ChatProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<CatalogPage />} />
                <Route path="coffees/:slug" element={<CoffeeDetailPage />} />
                <Route path="compare" element={<ComparisonPage />} />
              </Route>

              {/* Admin Login */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Admin Protected Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="coffees" element={<AdminCoffeesPage />} />
                <Route path="categories" element={<AdminCategoriesPage />} />
              </Route>

              {/* Catch-all Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ChatProvider>
        </CompareProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
