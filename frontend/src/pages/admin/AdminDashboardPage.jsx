import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Coffee,
  FolderTree,
  Flame,
  Droplets,
  Plus,
  ArrowRight,
  Sparkles,
  Layers,
  MapPin,
} from 'lucide-react';
import apiClient from '../../api/apiClient';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await apiClient.get('/dashboard-stats');
        setStats(res.data);
      } catch (err) {
        console.error('Gagal mengambil statistik dashboard', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-stone-200 w-48"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="bg-white border border-stone-300 h-28"></div>
          ))}
        </div>
      </div>
    );
  }

  const roast = stats?.roast_distribution || { Light: 0, Medium: 0, Dark: 0 };
  const acidity = stats?.acidity_distribution || { Rendah: 0, Sedang: 0, Tinggi: 0 };
  const categories = stats?.category_distribution || [];
  const recentCoffees = stats?.recent_coffees || [];

  return (
    <div className="space-y-8">
      {/* Page Title & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-300 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
            Ringkasan Statistik Katalog
          </h1>
          <p className="text-xs text-stone-500">
            Metrik database ensiklopedia kopi dan kesiapan pengetahuan untuk Barista AI.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/coffees?action=create"
            className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider border border-emerald-900 flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Kopi</span>
          </Link>

          <Link
            to="/admin/categories?action=create"
            className="px-3.5 py-2 bg-stone-800 hover:bg-stone-700 text-white text-xs font-bold uppercase tracking-wider border border-stone-900 flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Kategori</span>
          </Link>
        </div>
      </div>

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Coffees */}
        <div className="bg-white border-2 border-stone-900 p-5 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500 block mb-1">
              Total Kopi Terdata
            </span>
            <div className="text-3xl font-extrabold text-stone-900 font-mono">
              {stats?.total_coffees || 0}
            </div>
            <span className="text-[11px] text-emerald-800 font-medium">Biji Kopi Nusantara</span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 text-emerald-800 border border-emerald-300 flex items-center justify-center">
            <Coffee className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Total Categories */}
        <div className="bg-white border-2 border-stone-900 p-5 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500 block mb-1">
              Spesies Kategori
            </span>
            <div className="text-3xl font-extrabold text-stone-900 font-mono">
              {stats?.total_categories || 0}
            </div>
            <span className="text-[11px] text-stone-500 font-medium">Arabika, Robusta, dll</span>
          </div>
          <div className="w-12 h-12 bg-stone-100 text-stone-800 border border-stone-300 flex items-center justify-center">
            <FolderTree className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Roast Distribution summary */}
        <div className="bg-white border border-stone-300 p-5 flex flex-col justify-between shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
              Sebaran Sangrai
            </span>
            <Flame className="w-4 h-4 text-orange-600" />
          </div>
          <div className="grid grid-cols-3 gap-1 text-center font-mono">
            <div className="bg-stone-50 p-1.5 border border-stone-200">
              <span className="text-[10px] text-stone-500 block">Light</span>
              <span className="text-sm font-bold text-stone-900">{roast.Light}</span>
            </div>
            <div className="bg-stone-50 p-1.5 border border-stone-200">
              <span className="text-[10px] text-stone-500 block">Med</span>
              <span className="text-sm font-bold text-stone-900">{roast.Medium}</span>
            </div>
            <div className="bg-stone-50 p-1.5 border border-stone-200">
              <span className="text-[10px] text-stone-500 block">Dark</span>
              <span className="text-sm font-bold text-stone-900">{roast.Dark}</span>
            </div>
          </div>
        </div>

        {/* Card 4: Acidity Distribution summary */}
        <div className="bg-white border border-stone-300 p-5 flex flex-col justify-between shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
              Sebaran Asam (Acidity)
            </span>
            <Droplets className="w-4 h-4 text-blue-600" />
          </div>
          <div className="grid grid-cols-3 gap-1 text-center font-mono">
            <div className="bg-stone-50 p-1.5 border border-stone-200">
              <span className="text-[10px] text-stone-500 block">Rendah</span>
              <span className="text-sm font-bold text-stone-900">{acidity.Rendah}</span>
            </div>
            <div className="bg-stone-50 p-1.5 border border-stone-200">
              <span className="text-[10px] text-stone-500 block">Sedang</span>
              <span className="text-sm font-bold text-stone-900">{acidity.Sedang}</span>
            </div>
            <div className="bg-stone-50 p-1.5 border border-stone-200">
              <span className="text-[10px] text-stone-500 block">Tinggi</span>
              <span className="text-sm font-bold text-stone-900">{acidity.Tinggi}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two columns: Category Distribution & Recent Coffees */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Species breakdown */}
        <div className="lg:col-span-5 bg-white border border-stone-300 p-6">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900">
              Distribusi Spesies Kopi
            </h3>
            <Link
              to="/admin/categories"
              className="text-xs font-semibold text-emerald-800 hover:underline"
            >
              Kelola
            </Link>
          </div>

          <div className="space-y-3">
            {categories.map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200">
                <span className="text-xs font-bold text-stone-900">{cat.name}</span>
                <span className="px-2.5 py-0.5 bg-stone-900 text-white text-xs font-mono font-bold">
                  {cat.count} Kopi
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Recent Coffees Table */}
        <div className="lg:col-span-7 bg-white border border-stone-300 p-6">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900">
              Kopi Baru Ditambahkan
            </h3>
            <Link
              to="/admin/coffees"
              className="text-xs font-semibold text-emerald-800 hover:underline flex items-center gap-1"
            >
              <span>Lihat Semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-stone-100 border-b border-stone-200 text-stone-600 font-bold uppercase text-[10px]">
                  <th className="p-2.5">Nama Kopi</th>
                  <th className="p-2.5">Kategori</th>
                  <th className="p-2.5">Asal</th>
                  <th className="p-2.5">Roast</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {recentCoffees.map((c) => (
                  <tr key={c.id} className="hover:bg-stone-50">
                    <td className="p-2.5 font-bold text-stone-900">{c.name}</td>
                    <td className="p-2.5 text-stone-600">{c.category?.name}</td>
                    <td className="p-2.5 text-stone-600 truncate max-w-xs">{c.origin}</td>
                    <td className="p-2.5 font-mono text-stone-800">{c.roast_level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
