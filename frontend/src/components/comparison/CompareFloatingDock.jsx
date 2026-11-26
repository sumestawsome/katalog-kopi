import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GitCompare, X, ArrowRight, Trash2 } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';

const CompareFloatingDock = () => {
  const { selectedCoffees, removeFromCompare, clearCompare, setIsCompareOpen } = useCompare();
  const navigate = useNavigate();

  if (selectedCoffees.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-stone-900 text-white border-2 border-emerald-600 shadow-xl px-4 py-3 flex items-center gap-4 max-w-xl w-[92%] sm:w-auto">
      {/* Icon & Label */}
      <div className="flex items-center gap-2 pr-3 border-r border-stone-700">
        <GitCompare className="w-5 h-5 text-emerald-400" />
        <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">
          Komparasi Kopi
        </span>
        <span className="text-xs font-mono font-bold px-1.5 py-0.5 bg-emerald-700 text-white">
          {selectedCoffees.length}/2
        </span>
      </div>

      {/* Selected Items List */}
      <div className="flex items-center gap-2 flex-1 overflow-x-auto py-1">
        {selectedCoffees.map((coffee) => (
          <div
            key={coffee.id}
            className="flex items-center gap-2 bg-stone-800 border border-stone-700 px-2.5 py-1 text-xs whitespace-nowrap"
          >
            <span className="font-semibold text-stone-200">{coffee.name}</span>
            <button
              onClick={() => removeFromCompare(coffee.id)}
              className="text-stone-400 hover:text-rose-400 transition-colors"
              title="Hapus"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}

        {selectedCoffees.length === 1 && (
          <span className="text-xs text-stone-400 italic hidden sm:inline">
            Pilih 1 kopi lagi...
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 pl-2">
        <button
          onClick={() => {
            setIsCompareOpen(true);
            navigate('/compare');
          }}
          disabled={selectedCoffees.length < 2}
          className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors border ${
            selectedCoffees.length === 2
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500'
              : 'bg-stone-800 text-stone-500 border-stone-700 cursor-not-allowed'
          }`}
        >
          <span>Bandingkan</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={clearCompare}
          className="p-1.5 text-stone-400 hover:text-white transition-colors"
          title="Kosongkan pilihan"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CompareFloatingDock;
