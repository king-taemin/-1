import React, { useState, useEffect } from 'react';
import { MusicPresetType } from '../types';
import { startMusicPreset, stopMusicPreset, isAudioPlaying } from '../services/audioSynth';
import { Play, Square, Volume2, Music, Sparkles } from 'lucide-react';

interface MusicPlayerProps {
  preset: MusicPresetType;
  title: string;
  description: string;
  onPlayStateChange?: (isPlaying: boolean) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  preset,
  title,
  description,
  onPlayStateChange,
}) => {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Sync state
    setPlaying(isAudioPlaying());
  }, []);

  const togglePlay = () => {
    if (playing) {
      stopMusicPreset();
      setPlaying(false);
      onPlayStateChange?.(false);
    } else {
      startMusicPreset(preset);
      setPlaying(true);
      onPlayStateChange?.(true);
    }
  };

  return (
    <div className="bg-white/5 border-l-2 border-amber-400 border-t border-r border-b border-white/10 rounded-r-2xl p-6 shadow-xl relative overflow-hidden group">
      {/* Visual pulse glow when playing */}
      {playing && (
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl animate-pulse" />
      )}

      <div className="text-[10px] font-bold text-amber-400 font-mono uppercase tracking-[0.25em] mb-4">
        Music Prescription • 마음 음악 처방전
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center shrink-0">
            <Music className={`w-5 h-5 text-amber-300 ${playing ? 'animate-bounce' : ''}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-lg font-serif font-semibold text-amber-100">{title}</h4>
              {playing && (
                <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-amber-300 animate-pulse bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Playing
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 font-serif leading-snug mt-1">
              {description}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={togglePlay}
          className={`shrink-0 w-full sm:w-auto px-5 py-2.5 rounded-lg text-xs font-serif font-bold tracking-wide flex items-center justify-center gap-2 transition-all ${
            playing
              ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40 hover:bg-rose-500/30'
              : 'bg-amber-400 text-slate-950 hover:bg-amber-300 shadow-md'
          }`}
        >
          {playing ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>음악 멈추기</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>선율 들어가기</span>
            </>
          )}
        </button>
      </div>

      {/* Soundwave equalizer graphic animation from design html */}
      {playing && (
        <div className="mt-5 pt-3 border-t border-white/10 flex items-end gap-1.5 h-8 justify-start">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="w-1 rounded-full bg-amber-400/80 transition-all duration-300"
              style={{
                height: `${Math.sin(i * 0.8 + Date.now() / 200) * 12 + 16}px`,
                opacity: 0.4 + (i % 3) * 0.2,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
