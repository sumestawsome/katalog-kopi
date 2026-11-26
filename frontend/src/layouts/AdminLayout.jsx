import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Coffee,
  LayoutDashboard,
  Layers,
  FolderTree,
  LogOut,
  ExternalLink,
  Shield,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4">
        <div className="bg-white border border-stone-300 p-6 flex items-center gap-3">
          <div className="w-4 h-4 bg-emerald-700 animate-spin"></div>
          <span className="text-xs font-semibold text-stone-700">Memverifikasi sesi admin...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    navigate('/admin/login');
    return null;
  }

  const navItems = [
    { name: 'Dashboard Ringkasan', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Kelola Kopi Nusantara', path: '/admin/coffees', icon: Coffee },
    { name: 'Kelola Kategori Spesies', path: '/admin/categories', icon: FolderTree },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-stone-100 text-stone-900">
      {/* Sidebar */}
      <aside className="w-64 bg-stone-900 text-stone-300 border-r-2 border-stone-800 flex flex-col justify-between shrink-0 hidden md:flex">
        <div>
          {/* Brand */}
          <div className="p-6 border-b border-stone-800">
            <Link to="/admin/dashboard" className="flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-700 text-white flex items-center justify-center border border-emerald-600">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 block">
                  Panel Administrator
                </span>
                <span className="text-sm font-extrabold text-white tracking-tight block">
                  Kopi Nusantara
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-stone-500">
              Menu Manajemen
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold transition-colors border ${
                    active
                      ? 'bg-emerald-800 text-white border-emerald-700'
                      : 'text-stone-300 hover:text-white hover:bg-stone-800 border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-stone-400'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User & Actions */}
        <div className="p-4 border-t border-stone-800 space-y-3">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 text-xs text-stone-400 hover:text-white hover:bg-stone-800 transition-colors border border-stone-800"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Lihat Web Publik</span>
            </span>
            <span className="text-[10px] uppercase font-mono">Buka</span>
          </Link>

          <div className="bg-stone-800/80 p-3 border border-stone-700 flex items-center justify-between">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-7 h-7 bg-stone-700 flex items-center justify-center shrink-0">
                <User className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="truncate">
                <div className="text-xs font-bold text-white truncate">{user?.name || 'Admin'}</div>
                <div className="text-[10px] text-stone-400 truncate">{user?.email}</div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              title="Keluar"
              className="p-1.5 text-stone-400 hover:text-rose-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar for mobile/desktop */}
        <header className="h-16 bg-white border-b border-stone-300 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="md:hidden flex items-center gap-2">
              <div className="w-7 h-7 bg-emerald-800 text-white flex items-center justify-center">
                <Coffee className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-stone-900">
                Admin Panel
              </span>
            </div>

            <div className="hidden md:flex items-center gap-2 text-xs text-stone-500 font-mono">
              <span>Sistem REST API Laravel 11</span>
              <span>•</span>
              <span className="text-emerald-700 font-bold">Terhubung Database MySQL</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-xs font-semibold text-stone-600 hover:text-emerald-800 md:hidden"
            >
              Web Publik
            </Link>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
