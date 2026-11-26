import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Coffee, Shield, Lock, Mail, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isExpired = new URLSearchParams(location.search).get('expired');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.email?.[0] ||
        'Kredensial salah atau gagal menghubungi server.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const fillDefaultCredentials = () => {
    setEmail('admin@kopi.test');
    setPassword('password');
    setError('');
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 group mb-3">
            <div className="w-12 h-12 bg-emerald-800 text-white flex items-center justify-center border-2 border-emerald-950 group-hover:bg-emerald-700 transition-colors">
              <Coffee className="w-6 h-6" />
            </div>
          </Link>
          <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
            Portal Masuk Administrator
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Katalog & Ensiklopedia Kopi Nusantara
          </p>
        </div>

        {/* Session Expired Notice */}
        {isExpired && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Sesi login Anda telah berakhir. Silakan masuk kembali.</span>
          </div>
        )}

        {/* Error Banner */}
        {error && (
          <div className="mb-4 p-3.5 bg-rose-50 border border-rose-300 text-rose-900 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white border-2 border-stone-900 p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@kopi.test"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800 placeholder:text-stone-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-stone-50 border border-stone-300 focus:outline-none focus:border-emerald-800 placeholder:text-stone-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider border border-emerald-900 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer mt-2"
            >
              <span>{loading ? 'Memverifikasi...' : 'Masuk ke Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Credential Fill Button */}
          <div className="mt-6 pt-5 border-t border-stone-200">
            <button
              type="button"
              onClick={fillDefaultCredentials}
              className="w-full py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold border border-stone-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>Isi Kredensial Default (admin@kopi.test)</span>
            </button>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-xs font-semibold text-stone-600 hover:text-emerald-800 transition-colors"
          >
            ← Kembali ke Katalog Publik
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
