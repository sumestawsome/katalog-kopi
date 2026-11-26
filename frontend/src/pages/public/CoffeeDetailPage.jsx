import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Coffee,
  MapPin,
  Flame,
  Droplets,
  Sparkles,
  GitCompare,
  MessageSquare,
  Check,
  BookOpen,
  Compass,
  ShieldCheck,
  Share2,
} from 'lucide-react';
import apiClient from '../../api/apiClient';
import { useChat } from '../../context/ChatContext';
import { useCompare } from '../../context/CompareContext';

const CoffeeDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [coffee, setCoffee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { openWithCoffee } = useChat();
  const { addToCompare, removeFromCompare, isInCompare, setIsCompareOpen } = useCompare();

  useEffect(() => {
    const fetchCoffeeDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await apiClient.get(`/coffees/${slug}`);
        setCoffee(res.data.data || res.data);
      } catch (err) {
        console.error('Gagal mengambil detail kopi', err);
        setError('Kopi tidak ditemukan atau terjadi kendala saat memuat data.');
      } finally {
        setLoading(false);
      }
    };

    fetchCoffeeDetail();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-stone-300 p-8 animate-pulse space-y-6">
          <div className="h-6 bg-stone-200 w-32"></div>
          <div className="h-10 bg-stone-200 w-1/2"></div>
          <div className="h-64 bg-stone-200 w-full"></div>
          <div className="h-32 bg-stone-200 w-full"></div>
        </div>
      </div>
    );
  }

  if (error || !coffee) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-stone-300 p-10">
          <Coffee className="w-12 h-12 text-stone-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-stone-900 mb-2">Data Tidak Ditemukan</h2>
          <p className="text-sm text-stone-600 mb-6">{error || 'Kopi yang Anda cari tidak tersedia.'}</p>
          <Link
            to="/"
            className="px-5 py-2.5 bg-stone-900 text-white text-xs font-bold uppercase tracking-wider border border-stone-900 inline-flex items-center gap-2 hover:bg-stone-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Katalog</span>
          </Link>
        </div>
      </div>
    );
  }

  const inCompare = isInCompare(coffee.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back Link */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-emerald-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog Kopi</span>
        </Link>
      </div>

      {/* Main Showcase Banner */}
      <div className="bg-white border-2 border-stone-900 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden shadow-sm">
        {/* Left Column: Image or Visual */}
        <div className="lg:col-span-5 bg-stone-100 border-b lg:border-b-0 lg:border-r border-stone-300 relative min-h-[320px] flex items-center justify-center overflow-hidden">
          {coffee.img_url ? (
            <img
              src={coffee.img_url}
              alt={coffee.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center text-stone-400">
              <div className="w-20 h-20 bg-white border border-stone-300 flex items-center justify-center text-emerald-800 mb-3">
                <Coffee className="w-10 h-10" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-stone-500">
                Spesies {coffee.category?.name || 'Nusantara'}
              </span>
            </div>
          )}

          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-xs font-extrabold uppercase tracking-widest bg-emerald-800 text-white border border-emerald-950">
              {coffee.category?.name || 'Kopi'}
            </span>
          </div>
        </div>

        {/* Right Column: Key Details & CTA */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-stone-500 mb-2">
              <MapPin className="w-4 h-4 text-emerald-700" />
              <span>{coffee.origin}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mb-4">
              {coffee.name}
            </h1>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold bg-orange-100 text-orange-950 border border-orange-300">
                <Flame className="w-3.5 h-3.5" />
                <span>Sangrai: {coffee.roast_level}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold bg-emerald-50 text-emerald-900 border border-emerald-300">
                <Droplets className="w-3.5 h-3.5" />
                <span>Keasaman: {coffee.acidity_level}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold bg-stone-100 text-stone-800 border border-stone-300">
                <Compass className="w-3.5 h-3.5" />
                <span>Seduh: {coffee.brewing_method}</span>
              </span>
            </div>

            <p className="text-sm text-stone-700 leading-relaxed mb-6 font-normal border-l-2 border-emerald-700 pl-4 py-1">
              {coffee.summary}
            </p>

            {/* Flavor Notes Highlight */}
            <div className="bg-stone-50 border border-stone-300 p-4 mb-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500 block mb-1">
                Karakteristik & Flavor Notes
              </span>
              <p className="text-sm font-bold text-stone-900">
                {coffee.flavor_notes}
              </p>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 border-t border-stone-200 flex flex-wrap items-center gap-3">
            <button
              onClick={() => openWithCoffee(coffee)}
              className="px-6 py-3.5 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold uppercase tracking-widest border border-orange-700 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Tanya Barista AI tentang Kopi Ini</span>
            </button>

            <button
              onClick={() => {
                if (inCompare) {
                  removeFromCompare(coffee.id);
                } else {
                  addToCompare(coffee);
                  setIsCompareOpen(true);
                }
              }}
              className={`px-5 py-3.5 text-xs font-bold uppercase tracking-widest border flex items-center gap-2 transition-colors cursor-pointer ${
                inCompare
                  ? 'bg-emerald-800 text-white border-emerald-900'
                  : 'bg-white text-stone-900 border-stone-400 hover:bg-stone-50'
              }`}
            >
              {inCompare ? <Check className="w-4 h-4" /> : <GitCompare className="w-4 h-4" />}
              <span>{inCompare ? 'Ada di Komparasi' : 'Tambah ke Komparasi'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Deep Knowledge Section (Ensiklopedia Lengkap & Terroir) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: In-depth Knowledge */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-stone-300 p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-stone-200 pb-4 mb-6">
              <div className="w-8 h-8 bg-stone-900 text-white flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-stone-900 tracking-tight">
                  Ensiklopedia & Pengetahuan Terroir Lengkap
                </h2>
                <p className="text-xs text-stone-500">
                  Basis data mendalam yang digunakan Barista AI untuk menganalisis seduhan dan toleransi kesehatan.
                </p>
              </div>
            </div>

            <div className="prose prose-stone max-w-none text-xs sm:text-sm leading-relaxed text-stone-700 whitespace-pre-wrap">
              {coffee.knowledge_text}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Quick Tech Specs & Recommendations */}
        <div className="space-y-6">
          {/* Tech specs card */}
          <div className="bg-white border border-stone-300 p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 border-b border-stone-200 pb-3 mb-4">
              Spesifikasi Teknis
            </h3>

            <dl className="divide-y divide-stone-200 text-xs">
              <div className="py-2.5 flex justify-between">
                <dt className="text-stone-500 font-medium">Nama Varietas</dt>
                <dd className="font-bold text-stone-900">{coffee.name}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-stone-500 font-medium">Spesies Utama</dt>
                <dd className="font-bold text-emerald-800">{coffee.category?.name}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-stone-500 font-medium">Wilayah Asal</dt>
                <dd className="font-bold text-stone-900 text-right">{coffee.origin}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-stone-500 font-medium">Level Sangrai</dt>
                <dd className="font-bold text-stone-900">{coffee.roast_level}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-stone-500 font-medium">Level Acidity</dt>
                <dd className="font-bold text-stone-900">{coffee.acidity_level}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-stone-500 font-medium">Metode Seduh Saran</dt>
                <dd className="font-bold text-stone-900 text-right">{coffee.brewing_method}</dd>
              </div>
            </dl>
          </div>

          {/* Prompt Assist Card */}
          <div className="bg-emerald-900 text-white border-2 border-emerald-950 p-6">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Konsultasi AI Cepat</span>
            </div>
            <p className="text-xs text-emerald-100 leading-relaxed mb-4">
              Ingin tahu resep seduh optimal (gramasi, suhu air, klik gilingan) untuk {coffee.name}?
            </p>
            <button
              onClick={() => openWithCoffee(coffee)}
              className="w-full py-2.5 bg-white text-emerald-950 hover:bg-emerald-50 text-xs font-bold uppercase tracking-wider border border-white transition-colors"
            >
              Mulai Konsultasi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoffeeDetailPage;
