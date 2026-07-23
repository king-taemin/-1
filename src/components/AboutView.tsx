import React from 'react';
import { Sparkles, Heart, Music, Scroll, ShieldCheck, Mail } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="relative z-10 max-w-4xl mx-auto my-8 px-4 animate-fadeIn">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl backdrop-blur-md space-y-8 font-serif">
        {/* Banner */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-400/5 border border-amber-400/30 text-amber-300 text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Celestial Postbox Service</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif italic text-amber-100">
            나의 마음을 비추는 별빛 우체통 📮✨
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-serif">
            어린이들이 하루 동안 느낀 속상한 마음, 고민, 또는 기쁜 일기를 나누면<br />
            세상에 하나뿐인 나만의 별자리와 따뜻한 4줄 시, 마음 음악을 선물합니다.
          </p>
        </div>

        {/* 3 Core Gift Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-xl bg-slate-900/90 border border-white/10 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif font-bold text-white">1. 나만의 위로 별자리</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              아이의 마음에 용기와 위로를 불어넣는 나만의 밤하늘 별자리를 이름과 의미를 담아 지어줍니다.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/90 border border-white/10 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-400">
              <Scroll className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif font-bold text-white">2. 다정한 4줄 시 & 편지</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              속상함을 따뜻하게 감싸안는 다정한 4줄 시와 별빛 우체부의 공감 답장을 선사합니다.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/90 border border-white/10 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-400">
              <Music className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif font-bold text-white">3. 마음 음악 처방전</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              통기타, 잔잔한 피아노, 오르골 등 안정을 안겨주는 오디오 선율을 직접 들려줍니다.
            </p>
          </div>
        </div>

        {/* Safety & Educational Values */}
        <div className="p-6 rounded-xl bg-slate-900/90 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <ShieldCheck className="w-8 h-8 text-amber-400 shrink-0" />
          <div className="space-y-1">
            <h4 className="text-sm font-serif font-bold text-white">
              어린이를 위한 안전하고 다정한 감성 공간
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-serif">
              별빛 우체통은 초등학생의 눈높이에 맞춰 따뜻한 긍정 어조와 공감 중심의 AI 응답을 생성합니다.
              작성된 고민과 별자리는 개인 브라우저에 안전하게 저장되며 언제든 다시 꺼내어 볼 수 있습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
