import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BackgroundStars } from './components/BackgroundStars';
import { LetterForm } from './components/LetterForm';
import { ConstellationCard } from './components/ConstellationCard';
import { ConstellationAlbum } from './components/ConstellationAlbum';
import { PostcardModal } from './components/PostcardModal';
import { AboutView } from './components/AboutView';
import { StarlightResult } from './types';
import { sendStarlightLetter } from './services/api';
import { isAudioPlaying } from './services/audioSynth';

export default function App() {
  const [activeTab, setActiveTab] = useState<'write' | 'album' | 'about'>('write');
  const [isLoading, setIsLoading] = useState(false);
  const [currentResult, setCurrentResult] = useState<StarlightResult | null>(null);
  const [savedResults, setSavedResults] = useState<StarlightResult[]>([]);
  const [postcardItem, setPostcardItem] = useState<StarlightResult | null>(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load saved results from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('starlight_constellations_v1');
      if (stored) {
        setSavedResults(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load local saved constellations:', e);
    }
  }, []);

  // Save results helper
  const updateSavedStorage = (newList: StarlightResult[]) => {
    setSavedResults(newList);
    try {
      localStorage.setItem('starlight_constellations_v1', JSON.stringify(newList));
    } catch (e) {
      console.error('Failed to update local storage:', e);
    }
  };

  const handleFormSubmit = async (userText: string, emotionTag: string, nickname: string) => {
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const result = await sendStarlightLetter(userText, emotionTag, nickname);
      setCurrentResult(result);

      // Automatically auto-save to album
      const exists = savedResults.some((item) => item.id === result.id);
      if (!exists) {
        updateSavedStorage([result, ...savedResults]);
      }
    } catch (err: any) {
      console.error('Letter submission failed:', err);
      setErrorMsg(err.message || '별빛 우체통이 잠시 별빛을 모으는 중이에요. 다시 시도해 주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleSave = (item: StarlightResult) => {
    const isSaved = savedResults.some((s) => s.id === item.id);
    if (isSaved) {
      const filtered = savedResults.filter((s) => s.id !== item.id);
      updateSavedStorage(filtered);
    } else {
      updateSavedStorage([item, ...savedResults]);
    }
  };

  const handleDeleteSavedItem = (id: string) => {
    const filtered = savedResults.filter((s) => s.id !== id);
    updateSavedStorage(filtered);
    if (currentResult?.id === id) {
      // Keep in view, but won't be saved
    }
  };

  const handleSelectFromAlbum = (result: StarlightResult) => {
    setCurrentResult(result);
    setActiveTab('write');
  };

  const handleNewLetter = () => {
    setCurrentResult(null);
    setErrorMsg(null);
    setActiveTab('write');
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-serif selection:bg-amber-400 selection:text-slate-950 relative overflow-x-hidden">
      {/* Background Star Field */}
      <BackgroundStars />

      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedResults.length}
        isPlayingMusic={isPlayingMusic}
        setIsPlayingMusic={setIsPlayingMusic}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16 relative z-10">
        {/* Global Error Banner */}
        {errorMsg && (
          <div className="max-w-2xl mx-auto mt-6 px-4">
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs sm:text-sm font-serif flex items-center justify-between gap-3 shadow-lg">
              <span>{errorMsg}</span>
              <button
                onClick={() => setErrorMsg(null)}
                className="px-2 py-1 rounded bg-rose-950 text-white hover:bg-rose-900 text-xs font-mono"
              >
                닫기
              </button>
            </div>
          </div>
        )}

        {/* Tab Switcher */}
        {activeTab === 'write' && (
          <>
            {currentResult ? (
              <ConstellationCard
                result={currentResult}
                onSave={handleToggleSave}
                isSaved={savedResults.some((s) => s.id === currentResult.id)}
                onNewLetter={handleNewLetter}
                onOpenPostcard={(item) => setPostcardItem(item)}
                onPlayStateChange={(playing) => setIsPlayingMusic(playing)}
              />
            ) : (
              <LetterForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            )}
          </>
        )}

        {activeTab === 'album' && (
          <ConstellationAlbum
            savedList={savedResults}
            onSelectResult={handleSelectFromAlbum}
            onDeleteResult={handleDeleteSavedItem}
            onOpenPostcard={(item) => setPostcardItem(item)}
          />
        )}

        {activeTab === 'about' && <AboutView />}
      </main>

      {/* Postcard Modal */}
      <PostcardModal item={postcardItem} onClose={() => setPostcardItem(null)} />

      {/* Editorial Footer */}
      <footer className="relative z-10 py-6 px-6 border-t border-white/10 text-center md:flex md:justify-between items-center text-[10px] uppercase tracking-[0.3em] text-slate-500 font-mono">
        <span>Celestial Navigation System • Gemini Pro Engine • Child-Safety Filter Active</span>
        <span className="text-amber-400 mt-2 md:mt-0 block md:inline">starlight-postbox-v1.0.4</span>
      </footer>
    </div>
  );
}
