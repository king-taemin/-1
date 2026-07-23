import React from 'react';
import { Sparkles, Mail, Bookmark, Music, Volume2, VolumeX } from 'lucide-react';
import { isAudioPlaying, stopMusicPreset } from '../services/audioSynth';

interface HeaderProps {
  activeTab: 'write' | 'album' | 'about';
  setActiveTab: (tab: 'write' | 'album' | 'about') => void;
  savedCount: number;
  isPlayingMusic: boolean;
  setIsPlayingMusic: (playing: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  isPlayingMusic,
  setIsPlayingMusic,
}) => {
  const toggleSound = () => {
    if (isPlayingMusic || isAudioPlaying()) {
      stopMusicPreset();
      setIsPlayingMusic(false);
    }
  };

  const currentDateStr = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="relative z-10 w-full border-b border-white/10 bg-[#020617]/90 backdrop-blur-md pt-8 pb-6 px-4 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
        {/* Left: Serif Editorial Header */}
        <div
          onClick={() => setActiveTab('write')}
          className="cursor-pointer group select-none"
        >
          <div className="flex items-center gap-3">
            <h1 className="text-3xl md:text-4xl font-serif italic tracking-tight text-amber-200 group-hover:text-amber-300 transition-colors">
              나의 마음을 비추는 별빛 우체통
            </h1>
            <Sparkles className="w-5 h-5 text-amber-400 opacity-80 animate-pulse" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-400 mt-2 font-serif">
            Celestial Postbox for Young Hearts
          </p>
        </div>

        {/* Right: Date, Celestial Coordinates & Editorial Tabs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 justify-between md:justify-end">
          <div className="text-left md:text-right">
            <div className="text-sm md:text-base font-light font-serif text-slate-200">
              {currentDateStr}
            </div>
            <div className="text-[10px] uppercase tracking-widest text-amber-400 opacity-80 font-mono mt-0.5">
              밤하늘 좌표: 12.5°N 44.2°E • Gemini Pro Engine
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Sound status button */}
            {(isPlayingMusic || isAudioPlaying()) && (
              <button
                onClick={toggleSound}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-all animate-pulse"
                title="음악 끄기"
              >
                <Music className="w-3.5 h-3.5" />
                <span>Music Active</span>
                <VolumeX className="w-3.5 h-3.5 ml-1 opacity-80" />
              </button>
            )}

            <nav className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setActiveTab('write')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-serif tracking-wide transition-all ${
                  activeTab === 'write'
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>편지 쓰기</span>
              </button>

              <button
                onClick={() => setActiveTab('album')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-serif tracking-wide transition-all ${
                  activeTab === 'album'
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>별자리 앨범</span>
                {savedCount > 0 && (
                  <span className="px-1.5 py-0.2 text-[10px] rounded-full bg-slate-900 text-amber-300 font-bold border border-amber-400/50">
                    {savedCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('about')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-serif tracking-wide transition-all ${
                  activeTab === 'about'
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>안내</span>
              </button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};
