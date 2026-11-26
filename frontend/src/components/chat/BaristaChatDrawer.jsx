import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Coffee,
  RotateCcw,
  Sparkles,
  ChevronRight,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';
import { useChat } from '../../context/ChatContext';

const BaristaChatDrawer = () => {
  const {
    isOpen,
    setIsOpen,
    activeCoffee,
    resetActiveCoffee,
    messages,
    loading,
    modelUsed,
    sendMessage,
    clearChat,
  } = useChat();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, loading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    sendMessage(input);
    setInput('');
  };

  const handleQuickAsk = (question) => {
    sendMessage(question);
  };

  const quickQuestions = activeCoffee
    ? [
        `Bagaimana panduan seduh V60 untuk ${activeCoffee.name}?`,
        `Apakah ${activeCoffee.name} aman untuk lambung sensitif?`,
        `Jelaskan profil rasa dan terroir dari ${activeCoffee.name}.`,
      ]
    : [
        'Kopi apa yang paling aman untuk lambung sensitif?',
        'Apa perbedaan utama rasa Arabika, Robusta, dan Liberika?',
        'Rekomendasi kopi dengan keasaman segar sitrus tinggi?',
      ];

  return (
    <>
      {/* Global Floating Trigger Button (Bottom Right) */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-emerald-800 hover:bg-emerald-700 text-white px-4 py-3 border-2 border-emerald-950 shadow-2xl flex items-center gap-2.5 transition-all duration-150 group cursor-pointer"
        aria-label="Buka Chat Barista AI"
      >
        <div className="w-7 h-7 bg-emerald-900 border border-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
          <Coffee className="w-4 h-4 text-emerald-200" />
        </div>
        <div className="text-left">
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 block">
            Tanya Ahli
          </span>
          <span className="text-xs font-extrabold tracking-tight block">
            Barista Virtual AI
          </span>
        </div>
      </button>

      {/* Slide-over Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-over Drawer Content */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full sm:max-w-md bg-white border-l-2 border-stone-900 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 bg-stone-900 text-white border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-700 border border-emerald-600 flex items-center justify-center shrink-0">
              <Coffee className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold tracking-tight">Barista Virtual AI</h3>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.2 bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 bg-emerald-400"></span>
                  Online
                </span>
              </div>
              <p className="text-[11px] text-stone-400">
                Pakar Ensiklopedia & Metode Seduh Nusantara
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={clearChat}
              title="Reset Percakapan"
              className="p-2 text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Active Context Banner */}
        <div className="bg-stone-100 border-b border-stone-300 px-4 py-2.5 flex items-center justify-between text-xs">
          {activeCoffee ? (
            <div className="flex items-center gap-2">
              <span className="font-semibold text-stone-500">Fokus Kopi:</span>
              <span className="font-bold text-emerald-900 bg-emerald-50 px-2 py-0.5 border border-emerald-300">
                {activeCoffee.name}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-stone-600">
              <span className="w-2 h-2 bg-emerald-600"></span>
              <span className="font-medium">Konteks: Seluruh Katalog Kopi Nusantara</span>
            </div>
          )}

          {activeCoffee && (
            <button
              onClick={resetActiveCoffee}
              className="text-[11px] font-semibold text-orange-700 hover:text-orange-900 flex items-center gap-0.5 transition-colors"
              title="Reset ke seluruh katalog"
            >
              <span>Semua Kopi</span>
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-stone-50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                {msg.role === 'user' ? (
                  <span>Anda</span>
                ) : (
                  <>
                    <Coffee className="w-3 h-3 text-emerald-700" />
                    <span>Barista Virtual</span>
                  </>
                )}
              </div>

              <div
                className={`max-w-[88%] p-3.5 text-xs leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-stone-900 text-white border border-stone-900'
                    : msg.isError
                    ? 'bg-rose-50 text-rose-900 border border-rose-300'
                    : 'bg-white text-stone-900 border border-stone-300 shadow-xs'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-1.5 mb-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                <Coffee className="w-3 h-3 text-emerald-700" />
                <span>Barista Virtual Berpikir...</span>
              </div>
              <div className="p-3 bg-white border border-stone-300 flex items-center gap-2 text-xs text-stone-500">
                <div className="w-2 h-2 bg-emerald-700 animate-ping"></div>
                <span>Meramu data katalog dan parameter seduh...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions Pills */}
        <div className="p-3 bg-white border-t border-stone-200">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-2">
            Pertanyaan Cepat Siap Klik:
          </span>
          <div className="flex flex-col gap-1.5">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickAsk(q)}
                disabled={loading}
                className="text-left text-[11px] text-stone-700 hover:text-emerald-900 bg-stone-100 hover:bg-stone-200 border border-stone-300 px-2.5 py-1.5 flex items-center justify-between transition-colors disabled:opacity-50"
              >
                <span className="truncate">{q}</span>
                <ChevronRight className="w-3 h-3 text-stone-400 shrink-0 ml-1" />
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="p-3 bg-stone-100 border-t border-stone-300 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              activeCoffee
                ? `Tanyakan tentang ${activeCoffee.name}...`
                : 'Tanya barista tentang kopi Nusantara...'
            }
            disabled={loading}
            className="flex-1 bg-white border border-stone-300 px-3 py-2 text-xs text-stone-900 focus:outline-none focus:border-emerald-800 disabled:bg-stone-100 placeholder:text-stone-400"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider border border-emerald-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 shrink-0"
          >
            <span>Kirim</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </>
  );
};

export default BaristaChatDrawer;
