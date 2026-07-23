import React, { useState } from 'react';
import { StarPoint } from '../types';
import { Sparkles, Info } from 'lucide-react';

interface StarlightSkyCanvasProps {
  constellationName: string;
  constellationMeaning: string;
  stars: StarPoint[];
  connections: [number, number][];
  accentColor?: string;
}

export const StarlightSkyCanvas: React.FC<StarlightSkyCanvasProps> = ({
  constellationName,
  constellationMeaning,
  stars,
  connections,
  accentColor = '#FFD166',
}) => {
  const [selectedStar, setSelectedStar] = useState<StarPoint | null>(null);

  // Helper to convert percentages (10-90) to SVG viewbox coordinates (width 500, height 380)
  const getCoords = (star: StarPoint) => {
    const x = (star.x / 100) * 500;
    const y = (star.y / 100) * 380;
    return { x, y };
  };

  return (
    <div className="relative w-full rounded-2xl bg-slate-950/90 border border-white/10 overflow-hidden shadow-2xl group">
      {/* Background Star Nebulae Glow */}
      <div className="absolute inset-0 bg-radial from-slate-900/40 via-transparent to-transparent pointer-events-none" />
      <div
        className="absolute w-40 h-40 rounded-full blur-[80px] pointer-events-none opacity-20"
        style={{
          backgroundColor: accentColor,
          top: '20%',
          left: '30%',
        }}
      />

      {/* Constellation Title Overlay Header */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-start justify-between pointer-events-none">
        <div className="bg-slate-900/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 shadow-lg pointer-events-auto">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">Celestial Map</span>
          </div>
          <h3 className="text-base sm:text-lg font-serif italic text-white mt-0.5">
            {constellationName}
          </h3>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-[11px] font-serif text-slate-300">
          <Info className="w-3.5 h-3.5 text-amber-400" />
          <span>별을 눌러 응원의 글귀를 확인하세요</span>
        </div>
      </div>

      {/* SVG Night Sky Viewbox */}
      <svg
        viewBox="0 0 500 380"
        className="w-full h-[280px] sm:h-[350px] object-contain drop-shadow-2xl"
      >
        <defs>
          {/* Glowing filter for lines */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <radialGradient id="starGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor={accentColor} />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Constellation Connecting Lines */}
        {connections.map(([i, j], idx) => {
          const starA = stars[i];
          const starB = stars[j];
          if (!starA || !starB) return null;

          const pA = getCoords(starA);
          const pB = getCoords(starB);

          return (
            <line
              key={`line-${idx}`}
              x1={pA.x}
              y1={pA.y}
              x2={pB.x}
              y2={pB.y}
              stroke={accentColor}
              strokeWidth="1.8"
              strokeDasharray="4 2"
              opacity="0.65"
              filter="url(#glow)"
              className="animate-pulse"
            />
          );
        })}

        {/* Star Nodes */}
        {stars.map((star, idx) => {
          const { x, y } = getCoords(star);
          const isSelected = selectedStar?.id === star.id;

          return (
            <g
              key={star.id || idx}
              className="cursor-pointer transition-transform hover:scale-125"
              onClick={() => setSelectedStar(isSelected ? null : star)}
            >
              {/* Outer pulsing ring */}
              <circle
                cx={x}
                cy={y}
                r={isSelected ? 14 : 10}
                fill={accentColor}
                opacity={isSelected ? "0.4" : "0.2"}
                className="animate-ping"
                style={{ animationDuration: `${2 + (idx % 3)}s` }}
              />

              {/* Main star circle */}
              <circle
                cx={x}
                cy={y}
                r={isSelected ? 7 : 5}
                fill="#FFFFFF"
                stroke={accentColor}
                strokeWidth="2"
                filter="url(#glow)"
              />

              {/* Star Label */}
              <text
                x={x}
                y={y + 18}
                textAnchor="middle"
                fill="#E2E8F0"
                fontSize="11"
                fontWeight="600"
                className="pointer-events-none drop-shadow-md select-none"
              >
                {star.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Selected Star Tooltip Overlay */}
      {selectedStar && (
        <div className="absolute bottom-4 left-4 right-4 z-20 bg-slate-900/95 border border-amber-400/50 rounded-xl p-3 shadow-2xl backdrop-blur-md animate-fadeIn flex items-center justify-between gap-3 font-serif">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{selectedStar.name}</span>
            </div>
            <p className="text-xs text-slate-200 italic mt-0.5">
              "{selectedStar.description}"
            </p>
          </div>
          <button
            onClick={() => setSelectedStar(null)}
            className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-white/10"
          >
            닫기
          </button>
        </div>
      )}

      {/* Bottom Meaning Caption */}
      <div className="p-3 bg-slate-950 border-t border-white/10 text-center font-serif">
        <p className="text-xs text-slate-300 italic">
          ✨ "{constellationMeaning}"
        </p>
      </div>
    </div>
  );
};
