import React, { useState } from 'react';
import { StarlightResult } from '../types';
import { Sparkles, Trash2, Scroll, Music, Calendar, Search } from 'lucide-react';

interface ConstellationAlbumProps {
  savedList: StarlightResult[];
  onSelectResult: (result: StarlightResult) => void;
  onDeleteResult: (id: string) => void;
  onOpenPostcard: (result: StarlightResult) => void;
}

export const ConstellationAlbum: React.FC<ConstellationAlbumProps> = ({
  savedList,
  onSelectResult,
  onDeleteResult,
  onOpenPostcard,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredList = savedList.filter(
    (item) =>
      item.constellationName.includes(searchTerm) ||
      item.letterTitle.includes(searchTerm) ||
      item.userText.includes(searchTerm) ||
      item.emotionTag.includes(searchTerm)
  );

  return (
    <div className="relative z-10 max-w-5xl mx-auto my-8 px-4">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-mono uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Constellation Gallery • 보관함</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif italic text-amber-100">
              수집한 별자리 앨범 ({savedList.length}개)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-serif mt-1">
              지금까지 별빛 우체통이 지어준 당신만을 위한 다정한 별자리와 시입니다.
            </p>
          </div>

          {/* Search Box */}
          {savedList.length > 0 && (
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="별자리, 시, 단어 검색..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/90 border border-white/15 text-white placeholder-slate-500 text-xs font-serif focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>
          )}
        </div>

        {/* Empty State */}
        {savedList.length === 0 ? (
          <div className="text-center py-16 px-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-amber-400">
              <Sparkles className="w-8 h-8 animate-pulse" />
            </div>
            <h3 className="text-lg font-serif italic text-slate-200">
              아직 보관함에 별자리가 없어요
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 font-serif mt-1 max-w-sm mx-auto">
              [편지 쓰기] 메뉴에서 오늘의 고민이나 일기를 남기고 나만의 위로 별자리를 수집해보세요!
            </p>
          </div>
        ) : filteredList.length === 0 ? (
          <div className="text-center py-12 text-slate-400 font-serif text-sm">
            검색어와 일치하는 별자리가 없습니다.
          </div>
        ) : (
          /* Grid list of saved constellations */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredList.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900/90 border border-white/10 hover:border-amber-400/50 rounded-xl p-5 shadow-lg transition-all hover:scale-[1.01] flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-serif italic">
                      ✨ {item.constellationName}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <h4 className="text-base font-serif font-bold text-white line-clamp-1 mb-2 group-hover:text-amber-200">
                    {item.letterTitle}
                  </h4>

                  {/* Poem preview */}
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs font-serif text-slate-200 italic mb-4 line-clamp-2">
                    "{item.poem.join(' / ')}"
                  </div>

                  <p className="text-xs text-slate-400 font-serif line-clamp-2 mb-4">
                    {item.userText}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectResult(item)}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-serif transition-colors"
                    >
                      전체 편지 보기
                    </button>
                    <button
                      onClick={() => onOpenPostcard(item)}
                      className="px-2.5 py-1.5 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs transition-colors flex items-center gap-1 font-serif"
                      title="엽서 카드"
                    >
                      <Scroll className="w-3.5 h-3.5 text-amber-400" />
                      <span>엽서</span>
                    </button>
                  </div>

                  <button
                    onClick={() => onDeleteResult(item.id)}
                    className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                    title="보관함에서 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
