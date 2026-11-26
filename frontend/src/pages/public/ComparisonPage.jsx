import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GitCompare, Coffee, X, ArrowLeft, MessageSquare, AlertCircle, Plus } from 'lucide-react';
import apiClient from '../../api/apiClient';
import { useCompare } from '../../context/CompareContext';
import { useChat } from '../../context/ChatContext';

const ComparisonPage = () => {
  const { selectedCoffees, removeFromCompare, clearCompare, addToCompare } = useCompare();
  const { openWithCoffee } = useChat();

  const [allCoffees, setAllCoffees] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const res = await apiClient.get('/coffees?all=1');
        setAllCoffees(res.data.data || res.data);
      } catch (err) {
        console.error('Gagal mengambil daftar kopi', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const coffeeA = selectedCoffees[0];
  const coffeeB = selectedCoffees[1];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-300 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
            <GitCompare className="w-4 h-4" />
            <span>Fitur Komparasi 2 Kopi Nusantara</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            Perbandingan Berdampingan
          </h1>
          <p className="text-xs sm:text-sm text-stone-500">
            Bandingkan parameter sangrai, tingkat keasaman, terroir, dan kecocokan seduhan secara objektif.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {selectedCoffees.length > 0 && (
            <button
              onClick={clearCompare}
              className="px-3 py-2 text-xs font-bold text-stone-700 hover:text-rose-600 bg-white border border-stone-300 transition-colors"
            >
              Reset Komparasi
            </button>
          )}

          <Link
            to="/"
            className="px-4 py-2 bg-stone-900 text-white text-xs font-bold uppercase tracking-wider border border-stone-900 inline-flex items-center gap-1.5 hover:bg-stone-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Katalog</span>
          </Link>
        </div>
      </div>

      {/* Coffee Selection Dropdowns if less than 2 selected */}
      {selectedCoffees.length < 2 && (
        <div className="bg-amber-50 border-2 border-amber-300 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-amber-800 shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-amber-950">
                Pilih {2 - selectedCoffees.length} Kopi Lagi untuk Melengkapi Komparasi
              </h3>
              <p className="text-xs text-amber-800">
                Pilih langsung dari dropdown berikut atau cari di katalog utama.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <select
              onChange={(e) => {
                const found = allCoffees.find((c) => c.id === parseInt(e.target.value));
                if (found) addToCompare(found);
              }}
              defaultValue=""
              className="px-3 py-2 bg-white border border-amber-400 text-xs font-semibold text-stone-800 w-full md:w-64 focus:outline-none"
            >
              <option value="" disabled>
                -- Tambahkan Kopi Pilihan --
              </option>
              {allCoffees
                .filter((c) => !selectedCoffees.some((sc) => sc.id === c.id))
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.category?.name})
                  </option>
                ))}
            </select>
          </div>
        </div>
      )}

      {/* Comparison Table */}
      {selectedCoffees.length === 0 ? (
        <div className="bg-white border border-stone-300 p-16 text-center max-w-md mx-auto">
          <Coffee className="w-12 h-12 text-stone-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-stone-900 mb-1">Belum Ada Kopi yang Dipilih</h3>
          <p className="text-xs text-stone-600 mb-6">
            Silakan pilih 2 kopi dari katalog untuk melihat perbandingan terstruktur.
          </p>
          <Link
            to="/"
            className="px-5 py-2.5 bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider border border-emerald-900 inline-block hover:bg-emerald-700"
          >
            Buka Katalog Kopi
          </Link>
        </div>
      ) : (
        <div className="bg-white border-2 border-stone-900 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-stone-900 text-white border-b border-stone-800">
                  <th className="p-4 font-bold uppercase tracking-wider text-stone-400 w-1/4 border-r border-stone-800">
                    Parameter
                  </th>

                  {/* Coffee A Head */}
                  <th className="p-4 font-bold w-3/8 border-r border-stone-800">
                    {coffeeA ? (
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-base font-extrabold text-emerald-400 block">
                            {coffeeA.name}
                          </span>
                          <span className="text-[11px] text-stone-300 font-mono">
                            {coffeeA.category?.name}
                          </span>
                        </div>
                        <button
                          onClick={() => removeFromCompare(coffeeA.id)}
                          className="p-1 text-stone-400 hover:text-white hover:bg-stone-800"
                          title="Hapus kopi ini"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-stone-500 italic">Slot 1 Kosong</span>
                    )}
                  </th>

                  {/* Coffee B Head */}
                  <th className="p-4 font-bold w-3/8">
                    {coffeeB ? (
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-base font-extrabold text-emerald-400 block">
                            {coffeeB.name}
                          </span>
                          <span className="text-[11px] text-stone-300 font-mono">
                            {coffeeB.category?.name}
                          </span>
                        </div>
                        <button
                          onClick={() => removeFromCompare(coffeeB.id)}
                          className="p-1 text-stone-400 hover:text-white hover:bg-stone-800"
                          title="Hapus kopi ini"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-stone-500 italic">Slot 2 Kosong</span>
                    )}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-stone-200">
                <tr>
                  <td className="p-3.5 font-bold text-stone-600 bg-stone-50 border-r border-stone-300">
                    Kategori Spesies
                  </td>
                  <td className="p-3.5 font-bold text-stone-900 border-r border-stone-300">
                    {coffeeA?.category?.name || '-'}
                  </td>
                  <td className="p-3.5 font-bold text-stone-900">
                    {coffeeB?.category?.name || '-'}
                  </td>
                </tr>

                <tr>
                  <td className="p-3.5 font-bold text-stone-600 bg-stone-50 border-r border-stone-300">
                    Asal Daerah & Terroir
                  </td>
                  <td className="p-3.5 text-stone-800 border-r border-stone-300">
                    {coffeeA?.origin || '-'}
                  </td>
                  <td className="p-3.5 text-stone-800">{coffeeB?.origin || '-'}</td>
                </tr>

                <tr>
                  <td className="p-3.5 font-bold text-stone-600 bg-stone-50 border-r border-stone-300">
                    Tingkat Sangrai (Roast)
                  </td>
                  <td className="p-3.5 font-semibold text-stone-900 border-r border-stone-300">
                    {coffeeA ? (
                      <span className="px-2.5 py-1 bg-stone-100 border border-stone-300">
                        {coffeeA.roast_level}
                      </span>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="p-3.5 font-semibold text-stone-900">
                    {coffeeB ? (
                      <span className="px-2.5 py-1 bg-stone-100 border border-stone-300">
                        {coffeeB.roast_level}
                      </span>
                    ) : (
                      '-'
                    )}
                  </td>
                </tr>

                <tr>
                  <td className="p-3.5 font-bold text-stone-600 bg-stone-50 border-r border-stone-300">
                    Tingkat Keasaman (Acidity)
                  </td>
                  <td className="p-3.5 font-semibold text-stone-900 border-r border-stone-300">
                    {coffeeA ? (
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-900 border border-emerald-300">
                        {coffeeA.acidity_level}
                      </span>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="p-3.5 font-semibold text-stone-900">
                    {coffeeB ? (
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-900 border border-emerald-300">
                        {coffeeB.acidity_level}
                      </span>
                    ) : (
                      '-'
                    )}
                  </td>
                </tr>

                <tr>
                  <td className="p-3.5 font-bold text-stone-600 bg-stone-50 border-r border-stone-300">
                    Flavor Notes Dominan
                  </td>
                  <td className="p-3.5 font-medium text-stone-900 border-r border-stone-300 leading-relaxed">
                    {coffeeA?.flavor_notes || '-'}
                  </td>
                  <td className="p-3.5 font-medium text-stone-900 leading-relaxed">
                    {coffeeB?.flavor_notes || '-'}
                  </td>
                </tr>

                <tr>
                  <td className="p-3.5 font-bold text-stone-600 bg-stone-50 border-r border-stone-300">
                    Metode Seduh Rekomendasi
                  </td>
                  <td className="p-3.5 text-stone-800 border-r border-stone-300">
                    {coffeeA?.brewing_method || '-'}
                  </td>
                  <td className="p-3.5 text-stone-800">{coffeeB?.brewing_method || '-'}</td>
                </tr>

                <tr>
                  <td className="p-3.5 font-bold text-stone-600 bg-stone-50 border-r border-stone-300">
                    Ringkasan Sensori
                  </td>
                  <td className="p-3.5 text-stone-600 leading-relaxed border-r border-stone-300">
                    {coffeeA?.summary || '-'}
                  </td>
                  <td className="p-3.5 text-stone-600 leading-relaxed">{coffeeB?.summary || '-'}</td>
                </tr>

                <tr>
                  <td className="p-3.5 font-bold text-stone-600 bg-stone-50 border-r border-stone-300">
                    Tanya Barista AI
                  </td>
                  <td className="p-3.5 border-r border-stone-300">
                    {coffeeA && (
                      <button
                        onClick={() => openWithCoffee(coffeeA)}
                        className="px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-wider text-[11px] border border-orange-700 flex items-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Tanya {coffeeA.name}</span>
                      </button>
                    )}
                  </td>
                  <td className="p-3.5">
                    {coffeeB && (
                      <button
                        onClick={() => openWithCoffee(coffeeB)}
                        className="px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-wider text-[11px] border border-orange-700 flex items-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Tanya {coffeeB.name}</span>
                      </button>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComparisonPage;
