import React, { useState, useEffect } from 'react';
import { Search, Filter, RotateCcw, Coffee, Sparkles, SlidersHorizontal, AlertCircle } from 'lucide-react';
import apiClient from '../../api/apiClient';
import CoffeeCard from '../../components/catalog/CoffeeCard';
import { useChat } from '../../context/ChatContext';

const CatalogPage = () => {
  const [coffees, setCoffees] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedRoast, setSelectedRoast] = useState('');
  const [selectedAcidity, setSelectedAcidity] = useState('');
  const { setIsOpen } = useChat();

  const fetchCategories = async () => {
    try {
      const res = await apiClient.get('/categories');
      setCategories(res.data.data || res.data);
    } catch (err) {
      console.error('Gagal mengambil kategori', err);
    }
  };

  const fetchCoffees = async () => {
    setLoading(true);
    try {
      const params = {};
      if (keyword.trim()) params.keyword = keyword.trim();
      if (selectedCategory) params.category_id = selectedCategory;
      if (selectedRoast) params.roast_level = selectedRoast;
      if (selectedAcidity) params.acidity_level = selectedAcidity;
      params.all = 1; // get all coffees for seamless browsing

      const res = await apiClient.get('/coffees', { params });
      setCoffees(res.data.data || res.data);
    } catch (err) {
      console.error('Gagal mengambil daftar kopi', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCoffees();
    }, 250);
    return () => clearTimeout(timer);
  }, [keyword, selectedCategory, selectedRoast, selectedAcidity]);

  const handleResetFilters = () => {
    setKeyword('');
    setSelectedCategory('');
    setSelectedRoast('');
    setSelectedAcidity('');
  };

  const hasActiveFilters = keyword || selectedCategory || selectedRoast || selectedAcidity;

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="bg-stone-900 text-white border-b-2 border-emerald-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950 text-emerald-300 border border-emerald-700 text-xs font-bold tracking-widest uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Ensiklopedia Terkurasi & Asisten Cerdas</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Eksplorasi Mahakarya <br />
              <span className="text-emerald-400">Kopi Nusantara</span> Bersama AI.
            </h1>

            <p className="text-base sm:text-lg text-stone-300 leading-relaxed mb-8">
              Jelajahi keanekaragaman cita rasa biji kopi terbaik Indonesia dari Sabang sampai Merauke. Pelajari terroir, profil sangrai, dan konsultasikan racikan seduh ideal Anda langsung dengan Barista Virtual AI.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  const filterSection = document.getElementById('katalog-section');
                  filterSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest border border-emerald-600 transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Jelajahi Katalog</span>
                <Coffee className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsOpen(true)}
                className="px-6 py-3.5 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-widest border border-orange-500 transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Tanya Barista AI</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar Section */}
      <section id="katalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-stone-300 p-6 shadow-xs space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-stone-900">
                Pencarian & Kurasi Katalog
              </h2>
              <p className="text-xs text-stone-500">
                Saring berdasarkan spesies, tingkat sangrai, keasaman, atau kata kunci.
              </p>
            </div>

            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-stone-700 hover:text-rose-700 bg-stone-100 hover:bg-stone-200 border border-stone-300 transition-colors self-start lg:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Semua Filter</span>
              </button>
            )}
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Cari nama kopi, asal daerah, flavor notes, atau metode seduh (cth: Gayo, V60, Cokelat)..."
              className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-emerald-800 placeholder:text-stone-400"
            />
          </div>

          {/* Filter Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                Kategori Spesies
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 text-xs text-stone-800 focus:outline-none focus:border-emerald-800"
              >
                <option value="">Semua Spesies</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.coffees_count ?? 0})
                  </option>
                ))}
              </select>
            </div>

            {/* Roast Level Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                Tingkat Sangrai (Roast)
              </label>
              <select
                value={selectedRoast}
                onChange={(e) => setSelectedRoast(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 text-xs text-stone-800 focus:outline-none focus:border-emerald-800"
              >
                <option value="">Semua Tingkat Sangrai</option>
                <option value="Light">Light Roast</option>
                <option value="Medium">Medium Roast</option>
                <option value="Dark">Dark Roast</option>
              </select>
            </div>

            {/* Acidity Level Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                Tingkat Keasaman (Acidity)
              </label>
              <select
                value={selectedAcidity}
                onChange={(e) => setSelectedAcidity(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 text-xs text-stone-800 focus:outline-none focus:border-emerald-800"
              >
                <option value="">Semua Tingkat Asam</option>
                <option value="Rendah">Rendah (Aman Lambung)</option>
                <option value="Sedang">Sedang (Seimbang)</option>
                <option value="Tinggi">Tinggi (Bright Citric)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Catalog Grid Header */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Koleksi Tersedia:
            </span>
            <span className="px-2 py-0.5 bg-stone-900 text-white text-xs font-mono font-bold">
              {coffees.length} Kopi
            </span>
          </div>

          <div className="text-xs text-stone-500 hidden sm:block">
            Klik tombol "Bandingkan" pada kartu untuk mengadu 2 jenis kopi.
          </div>
        </div>

        {/* Coffee Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="bg-white border border-stone-300 h-96 p-4 animate-pulse flex flex-col justify-between"
              >
                <div className="bg-stone-200 h-44 w-full"></div>
                <div className="space-y-3 mt-4">
                  <div className="bg-stone-200 h-4 w-3/4"></div>
                  <div className="bg-stone-200 h-3 w-1/2"></div>
                  <div className="bg-stone-200 h-10 w-full"></div>
                </div>
                <div className="bg-stone-200 h-8 w-full mt-4"></div>
              </div>
            ))}
          </div>
        ) : coffees.length === 0 ? (
          <div className="mt-8 bg-white border border-stone-300 p-12 text-center max-w-lg mx-auto">
            <AlertCircle className="w-12 h-12 text-stone-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-stone-900 mb-1">
              Tidak Ada Kopi Ditemukan
            </h3>
            <p className="text-xs text-stone-600 mb-4">
              Tidak ada kopi yang sesuai dengan kriteria filter atau pencarian Anda. Silakan coba kata kunci lain.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 bg-stone-900 text-white text-xs font-bold uppercase tracking-wider border border-stone-900 hover:bg-stone-800"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {coffees.map((coffee) => (
              <CoffeeCard key={coffee.id} coffee={coffee} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default CatalogPage;
