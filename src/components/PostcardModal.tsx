import React from 'react';
import { StarlightResult } from '../types';
import { Sparkles, X, Printer, Heart, Mail } from 'lucide-react';

interface PostcardModalProps {
  item: StarlightResult | null;
  onClose: () => void;
}

export const PostcardModal: React.FC<PostcardModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden font-serif">
        {/* Top Decorative Postcard Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-amber-400" />
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-400">
              Starlight Postcard 💌
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Postcard Main Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950 p-6 rounded-xl border border-white/10 relative">
          {/* Virtual Stamp */}
          <div className="absolute top-4 right-4 w-12 h-14 border border-dashed border-amber-400/50 rounded flex flex-col items-center justify-center bg-amber-400/5 text-amber-300 text-[9px] font-mono uppercase">
            <Sparkles className="w-3.5 h-3.5 mb-0.5 text-amber-400" />
            <span>Stamp</span>
          </div>

          {/* Left Column: Constellation & Poem */}
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest block mb-1">
                Celestial Sign
              </span>
              <h3 className="text-xl font-serif italic text-white">
                {item.constellationName}
              </h3>
            </div>

            {/* 4 Line Poem Card */}
            <div className="p-4 rounded-lg bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 block mb-2">
                Poem of Solace 📜
              </span>
              <div className="text-xs font-serif italic text-slate-200 leading-relaxed space-y-1">
                {item.poem.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-slate-400 italic text-center font-serif">
              "{item.constellationMeaning}"
            </p>
          </div>

          {/* Right Column: Letter excerpt & Music */}
          <div className="space-y-4 pt-2 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>To. {item.nickname}</span>
                <span>{new Date(item.createdAt).toLocaleDateString()}</span>
              </div>

              <h4 className="text-sm font-serif font-bold text-amber-200">
                {item.letterTitle}
              </h4>

              <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 leading-relaxed line-clamp-6 font-serif">
                {item.letterBody}
              </div>
            </div>

            <div className="pt-2">
              <div className="text-[11px] text-amber-300/90 font-serif flex items-center gap-1">
                <Heart className="w-3 h-3 text-amber-400" />
                <span>추천 음악: {item.musicTitle}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-xs text-slate-400 font-serif">
            별빛 우체통이 당신의 마음을 응원합니다 ✨
          </p>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-serif font-bold transition-all shadow-md"
          >
            <Printer className="w-4 h-4" />
            <span>카드 인쇄/저장</span>
          </button>
        </div>
      </div>
    </div>
  );
};
