import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Coffee, GitCompare, MessageSquare, Shield, Layers } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { useCompare } from '../../context/CompareContext';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const { setIsOpen } = useChat();
  const { selectedCoffees, setIsCompareOpen } = useCompare();
  const { isAuthenticated } = useAuth();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-emerald-800 text-white flex items-center justify-center border border-emerald-900 group-hover:bg-emerald-700 transition-colors">
              <Coffee className="w-5 h-5 text-emerald-100" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-emerald-800 uppercase block">
                Ensiklopedia & Katalog
              </span>
              <span className="text-lg font-extrabold text-stone-900 tracking-tight block -mt-0.5">
                Kopi Nusantara
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className={`px-4 py-2 text-sm font-semibold transition-colors border ${
                isActive('/')
                  ? 'bg-stone-100 text-emerald-900 border-stone-400'
                  : 'text-stone-700 hover:text-stone-900 border-transparent hover:bg-stone-50'
              }`}
            >
              Katalog Kopi
            </Link>

            <Link
              to="/compare"
              className={`px-4 py-2 text-sm font-semibold transition-colors border flex items-center gap-2 ${
                isActive('/compare')
                  ? 'bg-stone-100 text-emerald-900 border-stone-400'
                  : 'text-stone-700 hover:text-stone-900 border-transparent hover:bg-stone-50'
              }`}
            >
              <GitCompare className="w-4 h-4 text-emerald-700" />
              <span>Komparasi</span>
              {selectedCoffees.length > 0 && (
                <span className="px-1.5 py-0.2 bg-emerald-700 text-white text-xs font-mono">
                  {selectedCoffees.length}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsOpen(true)}
              className="px-4 py-2 text-sm font-semibold text-stone-700 hover:text-stone-900 hover:bg-stone-50 transition-colors flex items-center gap-2 border border-transparent"
            >
              <MessageSquare className="w-4 h-4 text-orange-600" />
              <span>Barista AI</span>
            </button>
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/admin/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-stone-900 text-white hover:bg-stone-800 border border-stone-900 transition-colors"
              >
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>Panel Admin</span>
              </Link>
            ) : (
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-stone-700 hover:text-stone-950 border border-stone-300 hover:border-stone-500 bg-white hover:bg-stone-50 transition-colors"
              >
                <Shield className="w-3.5 h-3.5 text-stone-600" />
                <span>Admin Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
