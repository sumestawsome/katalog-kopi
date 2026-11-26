import React from 'react';
import { Coffee, ShieldCheck, HeartHandshake, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 border-t border-stone-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-emerald-700 text-white flex items-center justify-center border border-emerald-600">
                <Coffee className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-white tracking-tight uppercase">
                Katalog Kopi Nusantara
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed max-w-md">
              Platform ensiklopedia kopi Indonesia terintegrasi dengan kecerdasan buatan Barista Virtual. Mengeksplorasi terroir, varietas Arabika, Robusta, Liberika, hingga Excelsa dari Sabang sampai Merauke secara akurat.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-mono text-stone-500">
              <span className="inline-block w-2 h-2 bg-emerald-500"></span>
              <span>Didukung Model Groq Llama 3 & Qwen AI Berbasis Grounding Database</span>
            </div>
          </div>

          {/* Col 2: Kategori Spesies */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-200 mb-3 border-b border-stone-800 pb-2">
              Spesies Kopi
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="text-stone-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-600"></span>
                <span>Arabika (Dataran Tinggi)</span>
              </li>
              <li className="text-stone-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-600"></span>
                <span>Robusta (Fine Robusta)</span>
              </li>
              <li className="text-stone-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-600"></span>
                <span>Liberika (Lahan Gambut)</span>
              </li>
              <li className="text-stone-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-600"></span>
                <span>Excelsa (Lereng Pegunungan)</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigasi & Sistem */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-200 mb-3 border-b border-stone-800 pb-2">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors">
                  Katalog Lengkap
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-emerald-400 transition-colors">
                  Fitur Komparasi 2 Kopi
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-emerald-400 transition-colors">
                  Portal Admin & Pengelola
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 Katalog & Ensiklopedia Kopi Nusantara. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-4">
            <span className="text-stone-400 font-medium">Zero Border-Radius Design</span>
            <span>•</span>
            <span className="text-stone-400 font-medium">Sora Typography</span>
            <span>•</span>
            <span className="text-stone-400 font-medium">Strict Anti-Emoji UI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
