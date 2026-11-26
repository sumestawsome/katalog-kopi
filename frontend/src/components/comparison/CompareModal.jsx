import React from 'react';
import { X, GitCompare, Coffee, MapPin, Flame, Droplets, Check, AlertCircle } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { useChat } from '../../context/ChatContext';

const CompareModal = () => {
  const { selectedCoffees, removeFromCompare, clearCompare, isCompareOpen, setIsCompareOpen } = useCompare();
  const { openWithCoffee } = useChat();

  if (!isCompareOpen) return null;

  const coffeeA = selectedCoffees[0];
  const coffeeB = selectedCoffees[1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/80 p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white border-2 border-stone-900 max-w-4xl w-full max-h-[90vh] flex flex-col my-auto shadow-2xl">
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-stone-900 text-white flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-700 flex items-center justify-center border border-emerald-600">
              <GitCompare className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight">
                Komparasi Langsung 2 Kopi Nusantara
              </h2>
              <p className="text-xs text-stone-400">
                Analisis perbandingan varietas, keasaman, profil sangrai, dan karakter seduh.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCompareOpen(false)}
            className="p-2 text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {selectedCoffees.length < 2 ? (
            <div className="p-8 text-center bg-stone-50 border border-stone-200">
              <AlertCircle className="w-10 h-10 text-orange-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-stone-900 mb-1">
                Pilih 2 Kopi untuk Dibandingkan
              </h3>
              <p className="text-xs text-stone-600 max-w-sm mx-auto mb-4">
                Saat ini baru {selectedCoffees.length} kopi yang terpilih. Silakan kembali ke katalog dan klik tombol "Bandingkan" pada kartu kopi lainnya.
              </p>
              <button
                onClick={() => setIsCompareOpen(false)}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-stone-900 text-white hover:bg-stone-800 border border-stone-900"
              >
                Kembali ke Katalog
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto border border-stone-300">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-stone-100 border-b border-stone-300">
                    <th className="p-3 font-bold uppercase tracking-wider text-stone-500 w-1/4 border-r border-stone-300">
                      Parameter Komparasi
                    </th>
                    <th className="p-3 font-bold text-stone-900 w-3/8 border-r border-stone-300">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-emerald-900">{coffeeA.name}</span>
                        <button
                          onClick={() => removeFromCompare(coffeeA.id)}
                          className="text-stone-400 hover:text-rose-600"
                          title="Hapus"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </th>
                    <th className="p-3 font-bold text-stone-900 w-3/8">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-emerald-900">{coffeeB.name}</span>
                        <button
                          onClick={() => removeFromCompare(coffeeB.id)}
                          className="text-stone-400 hover:text-rose-600"
                          title="Hapus"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  <tr>
                    <td className="p-3 font-semibold text-stone-600 bg-stone-50 border-r border-stone-300">
                      Kategori Spesies
                    </td>
                    <td className="p-3 font-bold text-stone-900 border-r border-stone-300">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300">
                        {coffeeA.category?.name || '-'}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-stone-900">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300">
                        {coffeeB.category?.name || '-'}
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-stone-600 bg-stone-50 border-r border-stone-300">
                      Asal Daerah & Terroir
                    </td>
                    <td className="p-3 text-stone-800 border-r border-stone-300">{coffeeA.origin}</td>
                    <td className="p-3 text-stone-800">{coffeeB.origin}</td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-stone-600 bg-stone-50 border-r border-stone-300">
                      Tingkat Sangrai (Roast)
                    </td>
                    <td className="p-3 font-semibold text-stone-900 border-r border-stone-300">
                      {coffeeA.roast_level}
                    </td>
                    <td className="p-3 font-semibold text-stone-900">{coffeeB.roast_level}</td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-stone-600 bg-stone-50 border-r border-stone-300">
                      Tingkat Keasaman (Acidity)
                    </td>
                    <td className="p-3 font-semibold text-stone-900 border-r border-stone-300">
                      {coffeeA.acidity_level}
                    </td>
                    <td className="p-3 font-semibold text-stone-900">{coffeeB.acidity_level}</td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-stone-600 bg-stone-50 border-r border-stone-300">
                      Flavor Notes
                    </td>
                    <td className="p-3 font-medium text-stone-800 border-r border-stone-300 leading-relaxed">
                      {coffeeA.flavor_notes}
                    </td>
                    <td className="p-3 font-medium text-stone-800 leading-relaxed">
                      {coffeeB.flavor_notes}
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-stone-600 bg-stone-50 border-r border-stone-300">
                      Metode Seduh Saran
                    </td>
                    <td className="p-3 text-stone-800 border-r border-stone-300">
                      {coffeeA.brewing_method}
                    </td>
                    <td className="p-3 text-stone-800">{coffeeB.brewing_method}</td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-stone-600 bg-stone-50 border-r border-stone-300">
                      Ringkasan Sensori
                    </td>
                    <td className="p-3 text-stone-600 leading-relaxed border-r border-stone-300">
                      {coffeeA.summary}
                    </td>
                    <td className="p-3 text-stone-600 leading-relaxed">{coffeeB.summary}</td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-stone-600 bg-stone-50 border-r border-stone-300">
                      Tanya Barista AI
                    </td>
                    <td className="p-3 border-r border-stone-300">
                      <button
                        onClick={() => {
                          setIsCompareOpen(false);
                          openWithCoffee(coffeeA);
                        }}
                        className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-wider text-[11px] border border-orange-700"
                      >
                        Tanya tentang {coffeeA.name}
                      </button>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => {
                          setIsCompareOpen(false);
                          openWithCoffee(coffeeB);
                        }}
                        className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-wider text-[11px] border border-orange-700"
                      >
                        Tanya tentang {coffeeB.name}
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-100 border-t border-stone-300 flex items-center justify-between">
          <button
            onClick={clearCompare}
            className="text-xs font-semibold text-stone-600 hover:text-rose-600 transition-colors"
          >
            Kosongkan Pilihan Komparasi
          </button>
          <button
            onClick={() => setIsCompareOpen(false)}
            className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-stone-900 text-white hover:bg-stone-800 border border-stone-900"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompareModal;
