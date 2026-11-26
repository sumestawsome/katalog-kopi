import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, MapPin, Flame, Droplets, GitCompare, MessageSquare, ArrowRight, Check } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { useChat } from '../../context/ChatContext';

const CoffeeCard = ({ coffee }) => {
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const { openWithCoffee } = useChat();

  const inCompare = isInCompare(coffee.id);

  const getRoastColor = (level) => {
    switch (level) {
      case 'Light':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Medium':
        return 'bg-orange-100 text-orange-950 border-orange-300';
      case 'Dark':
        return 'bg-stone-800 text-stone-100 border-stone-900';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-300';
    }
  };

  const getAcidityBadge = (level) => {
    switch (level) {
      case 'Rendah':
        return 'bg-emerald-50 text-emerald-800 border-emerald-300';
      case 'Sedang':
        return 'bg-blue-50 text-blue-800 border-blue-300';
      case 'Tinggi':
        return 'bg-rose-50 text-rose-800 border-rose-300';
      default:
        return 'bg-stone-50 text-stone-700 border-stone-200';
    }
  };

  return (
    <div className="bg-white border border-stone-300 flex flex-col h-full hover:border-emerald-700 transition-all duration-150 group">
      {/* Visual Header / Image area */}
      <div className="relative h-44 bg-stone-100 border-b border-stone-200 overflow-hidden flex items-center justify-center">
        {coffee.img_url ? (
          <img
            src={coffee.img_url}
            alt={coffee.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-stone-400 p-4 text-center">
            <div className="w-12 h-12 bg-white border border-stone-300 flex items-center justify-center text-emerald-800 mb-2">
              <Coffee className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono tracking-wider text-stone-500 uppercase">
              {coffee.category?.name || 'Kopi Nusantara'}
            </span>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-emerald-800 text-white border border-emerald-950">
            {coffee.category?.name || 'Nusantara'}
          </span>
        </div>

        {/* Compare Toggle Button */}
        <button
          onClick={() => (inCompare ? removeFromCompare(coffee.id) : addToCompare(coffee))}
          title={inCompare ? 'Hapus dari komparasi' : 'Tambahkan ke komparasi'}
          className={`absolute top-3 right-3 px-2 py-1 text-xs font-semibold border flex items-center gap-1 transition-colors ${
            inCompare
              ? 'bg-orange-600 text-white border-orange-700 hover:bg-orange-700'
              : 'bg-white/90 text-stone-800 border-stone-400 hover:bg-white hover:text-orange-600'
          }`}
        >
          {inCompare ? <Check className="w-3.5 h-3.5" /> : <GitCompare className="w-3.5 h-3.5" />}
          <span className="text-[11px]">{inCompare ? 'Terpilih' : 'Bandingkan'}</span>
        </button>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Origin */}
          <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="truncate">{coffee.origin}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-stone-900 group-hover:text-emerald-800 transition-colors tracking-tight mb-2">
            <Link to={`/coffees/${coffee.slug}`}>{coffee.name}</Link>
          </h3>

          {/* Badges: Roast & Acidity */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border ${getRoastColor(
                coffee.roast_level
              )}`}
            >
              <Flame className="w-3 h-3" />
              <span>Roast: {coffee.roast_level}</span>
            </span>

            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border ${getAcidityBadge(
                coffee.acidity_level
              )}`}
            >
              <Droplets className="w-3 h-3" />
              <span>Asam: {coffee.acidity_level}</span>
            </span>
          </div>

          {/* Summary description */}
          <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed mb-4">
            {coffee.summary}
          </p>

          {/* Flavor Notes Box */}
          <div className="bg-stone-50 border border-stone-200 p-2.5 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
              Flavor Notes
            </span>
            <p className="text-xs font-semibold text-stone-800 line-clamp-2">
              {coffee.flavor_notes}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-stone-200 flex items-center gap-2">
          <Link
            to={`/coffees/${coffee.slug}`}
            className="flex-1 py-2 px-3 text-center text-xs font-bold uppercase tracking-wider bg-stone-900 text-white hover:bg-emerald-800 transition-colors border border-stone-900 hover:border-emerald-900 inline-flex items-center justify-center gap-1.5"
          >
            <span>Detail Lengkap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => openWithCoffee(coffee)}
            title="Tanya Barista AI tentang kopi ini"
            className="p-2 bg-orange-600 text-white hover:bg-orange-700 transition-colors border border-orange-700 flex items-center justify-center shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoffeeCard;
