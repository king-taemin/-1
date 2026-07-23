import React, { useState } from 'react';
import { StarlightResult } from '../types';
import { StarlightSkyCanvas } from './StarlightSkyCanvas';
import { MusicPlayer } from './MusicPlayer';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Heart,
  BookmarkCheck,
  Bookmark,
  Send,
  Share2,
  Scroll,
  CheckCircle2,
  Quote,
} from 'lucide-react';

interface ConstellationCardProps {
  result: StarlightResult;
  onSave: (item: StarlightResult) => void;
  isSaved: boolean;
  onNewLetter: () => void;
  onOpenPostcard: (item: StarlightResult) => void;
  onPlayStateChange?: (playing: boolean) => void;
}

export const ConstellationCard: React.FC<ConstellationCardProps> = ({
  result,
  onSave,
  isSaved,
  onNewLetter,
  onOpenPostcard,
  onPlayStateChange,
}) => {
  const [isReadingTTS, setIsReadingTTS] = useState(false);
  const [copied, setCopied] = useState(false);

  // Text To Speech handler
  const handleToggleTTS = () => {
    if (!('speechSynthesis' in window)) {
      alert('사용하시는 브라우저가 음성 읽기를 지원하지 않습니다.');
      return;
    }

    if (isReadingTTS) {
      window.speechSynthesis.cancel();
      setIsReadingTTS(false);
    } else {
      window.speechSynthesis.cancel();
      const textToRead = `${result.nickname} 어린이에게 보낸 별빛 편지입니다. ${result.letterTitle}. ${result.letterBody}. 그리고 당신만을 위한 시입니다. ${result.poem.join('. ')}.`;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.9; // Friendly gentle pace
      utterance.pitch = 1.0;

      utterance.onend = () => setIsReadingTTS(false);
      utterance.onerror = () => setIsReadingTTS(false);

      window.speechSynthesis.speak(utterance);
      setIsReadingTTS(true);
    }
  };

  const handleShareCopy = () => {
    const textToShare = `✨ [나의 마음을 비추는 별빛 우체통]\n\n🌟 별자리: ${result.constellationName}\n📜 4줄 시:\n${result.poem.join('\n')}\n\n📮 별빛 편지 일부:\n"${result.letterBody.slice(0, 100)}..."`;
    navigator.clipboard.writeText(textToShare);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="relative z-10 max-w-4xl mx-auto my-8 px-4 space-y-6 animate-fadeIn">
      {/* Editorial Main Container */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
        {/* Top Eyebrow & Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest border border-amber-500/30 px-2.5 py-1 rounded bg-amber-400/5 font-mono">
              The Gift of Gemini • {result.nickname}
            </span>
            <span className="px-2.5 py-1 rounded bg-white/5 text-slate-300 text-xs font-serif border border-white/10">
              #{result.emotionTag}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleTTS}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-serif transition-all ${
                isReadingTTS
                  ? 'bg-amber-400 text-slate-950 font-bold animate-pulse'
                  : 'bg-white/5 text-slate-200 hover:text-white border border-white/10 hover:bg-white/10'
              }`}
            >
              {isReadingTTS ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>읽기 멈추기</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>다정한 목소리로 듣기</span>
                </>
              )}
            </button>

            <button
              onClick={() => onSave(result)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-serif transition-all ${
                isSaved
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-white/5 text-slate-200 hover:text-white border border-white/10 hover:bg-white/10'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>앨범에 저장됨</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5 text-amber-400" />
                  <span>별자리 저장</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Constellation Title (Asymmetric Editorial Style) */}
        <div className="relative mb-8 pl-2">
          <span className="text-[11px] uppercase tracking-[0.3em] text-amber-400 block mb-1 font-mono">
            Celestial Constellation
          </span>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-white leading-tight">
            <span className="italic text-amber-200">{result.constellationName}</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-serif italic mt-2">
            "{result.constellationMeaning}"
          </p>
        </div>

        {/* Postman's Comfort Reply Letter */}
        <div className="space-y-3 mb-8">
          <div className="flex items-center gap-2 text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <h4 className="text-lg sm:text-xl font-serif font-bold text-amber-100">
              {result.letterTitle}
            </h4>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/80 border border-white/10 text-slate-200 text-sm sm:text-base font-serif leading-relaxed space-y-3 whitespace-pre-line shadow-inner">
            {result.letterBody}
          </div>
        </div>

        {/* Custom Constellation Canvas Section */}
        <div className="mb-8">
          <StarlightSkyCanvas
            constellationName={result.constellationName}
            constellationMeaning={result.constellationMeaning}
            stars={result.constellationStars}
            connections={result.constellationConnections}
            accentColor={result.accentColor}
          />
        </div>

        {/* 4-Line Poem Section (Editorial Blockquote) */}
        <div className="mb-8 p-6 sm:p-8 rounded-xl bg-slate-900/90 border border-white/10 relative overflow-hidden">
          <div className="w-12 h-[2px] bg-amber-400 mb-4"></div>

          <span className="text-[10px] uppercase tracking-[0.25em] text-amber-400 font-mono block mb-3">
            Poem of Solace • 4줄의 위로 시
          </span>

          <blockquote className="text-lg sm:text-2xl font-serif italic leading-relaxed text-slate-100 space-y-2 max-w-xl">
            {result.poem.map((line, i) => (
              <p key={i} className="drop-shadow-sm">
                {line}
              </p>
            ))}
          </blockquote>
        </div>

        {/* Music Prescription Section */}
        <div className="mb-8">
          <MusicPlayer
            preset={result.musicPreset}
            title={result.musicTitle}
            description={result.musicDescription}
            onPlayStateChange={onPlayStateChange}
          />
        </div>

        {/* Actionable Soothing Tip */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-slate-300 text-xs sm:text-sm mb-8 font-serif">
          <Heart className="w-4 h-4 text-amber-400 shrink-0" />
          <div>
            <span className="font-bold text-amber-300">오늘의 마음 케어: </span>
            <span>{result.comfortTip}</span>
          </div>
        </div>

        {/* Bottom Editorial Actions */}
        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenPostcard(result)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-serif border border-white/10 transition-all"
            >
              <Scroll className="w-4 h-4 text-amber-400" />
              <span>별빛 엽서 카드 보기 💌</span>
            </button>

            <button
              onClick={handleShareCopy}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs sm:text-sm font-serif border border-white/10 transition-all"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>복사되었습니다</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-amber-400" />
                  <span>시/별자리 복사하기</span>
                </>
              )}
            </button>
          </div>

          <button
            onClick={onNewLetter}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-serif font-bold transition-all shadow-md"
          >
            <Send className="w-4 h-4" />
            <span>다른 이야기 편지 쓰기 📮</span>
          </button>
        </div>
      </div>
    </div>
  );
};
