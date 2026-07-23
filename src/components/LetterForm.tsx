import React, { useState } from 'react';
import { Sparkles, Send, User, Tag, HeartHandshake, HelpCircle } from 'lucide-react';
import { SAMPLE_PROMPTS } from '../data/samplePrompts';
import { PromptSample } from '../types';

interface LetterFormProps {
  onSubmit: (text: string, emotionTag: string, nickname: string) => void;
  isLoading: boolean;
}

const EMOTION_TAGS = [
  { label: '고민 있어요 💭', value: '고민있어요' },
  { label: '속상해요 😢', value: '속상해요' },
  { label: '친구와 다퉜어요 🤝', value: '친구와다퉜어요' },
  { label: '시험/공부 걱정 📝', value: '시험공부' },
  { label: '기쁜 일이 있어요! 🎉', value: '기쁜일' },
  { label: '칭찬받고 싶어요 🌟', value: '칭찬받고싶어요' },
  { label: '마음이 쓸쓸해요 🌙', value: '쓸쓸해요' },
];

export const LetterForm: React.FC<LetterFormProps> = ({ onSubmit, isLoading }) => {
  const [nickname, setNickname] = useState('별빛 어린이');
  const [emotionTag, setEmotionTag] = useState('고민있어요');
  const [userText, setUserText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userText.trim()) return;
    onSubmit(userText, emotionTag, nickname);
  };

  const handleSelectSample = (sample: PromptSample) => {
    setUserText(sample.text);
    setEmotionTag(sample.tag);
  };

  return (
    <div className="relative z-10 max-w-3xl mx-auto my-8 px-4">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
        {/* Editorial Eyebrow Tag */}
        <div className="flex justify-between items-center mb-6">
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest border border-amber-500/30 px-2.5 py-1 rounded bg-amber-400/5 font-mono">
            Input Diary • 별빛 우체통
          </span>
          <span className="text-xs text-slate-400 font-serif italic hidden sm:inline-block">
            "마음의 소리를 자유롭게 적어주세요"
          </span>
        </div>

        {/* Banner greeting */}
        <div className="text-left mb-8 border-b border-white/10 pb-6">
          <h2 className="text-2xl sm:text-3xl font-serif italic font-medium text-amber-100 tracking-tight">
            어떤 마음이 밤하늘을 머뭇거리고 있나요?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 font-serif leading-relaxed">
            속상한 일, 친구 이야기, 시험 걱정, 또는 혼자 간직하고 싶었던 예쁜 꿈까지...<br />
            무엇이든 적어주시면 당신을 위한 밤하늘 별자리와 4줄 시를 지어드릴게요.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Top Info Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nickname Input */}
            <div>
              <label className="block text-xs font-serif uppercase tracking-wider text-amber-300/90 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span>어린이 별명 (이름)</span>
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="예: 별빛 어린이, 용기 있는 별"
                maxLength={20}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/15 text-white placeholder-slate-500 text-sm font-serif focus:outline-none focus:border-amber-400 transition-colors"
                disabled={isLoading}
              />
            </div>

            {/* Emotion Selector */}
            <div>
              <label className="block text-xs font-serif uppercase tracking-wider text-amber-300/90 mb-1.5 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                <span>오늘의 마음 주제</span>
              </label>
              <select
                value={emotionTag}
                onChange={(e) => setEmotionTag(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/15 text-white text-sm font-serif focus:outline-none focus:border-amber-400 transition-colors"
                disabled={isLoading}
              >
                {EMOTION_TAGS.map((tag) => (
                  <option key={tag.value} value={tag.value} className="bg-slate-900 text-white">
                    {tag.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Tag Pills */}
          <div className="flex flex-wrap gap-2">
            {EMOTION_TAGS.map((tag) => (
              <button
                key={tag.value}
                type="button"
                onClick={() => setEmotionTag(tag.value)}
                className={`px-3 py-1 rounded-lg text-xs font-serif transition-all ${
                  emotionTag === tag.value
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                    : 'bg-white/5 text-slate-300 border border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>

          {/* Textarea */}
          <div className="relative">
            <label className="block text-xs font-serif uppercase tracking-wider text-amber-300/90 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
                <span>별빛 우체통에게 전할 마음 일기</span>
              </span>
              <span className="text-slate-500 text-[11px] font-mono">
                {userText.length} / 500자
              </span>
            </label>
            <textarea
              value={userText}
              onChange={(e) => setUserText(e.target.value)}
              maxLength={500}
              rows={6}
              placeholder="오늘 학교에서 무슨 일이 있었나요? 속상했거나 하고 싶었던 이야기를 자유롭게 마음껏 적어보세요..."
              className="w-full p-4 rounded-xl bg-slate-900/90 border border-white/15 text-slate-100 placeholder-slate-500 text-sm sm:text-base font-serif italic leading-relaxed focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 transition-all resize-none"
              disabled={isLoading}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !userText.trim()}
            className={`w-full py-4 rounded-xl font-serif font-bold text-base sm:text-lg flex items-center justify-center gap-3 transition-all shadow-xl ${
              isLoading || !userText.trim()
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/10'
                : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-400/10 hover:scale-[1.005] active:scale-[0.995]'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>밤하늘에서 당신만을 위한 별자리를 조각하는 중...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>별빛 우체통에 편지 넣기 📮✨</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Sample Prompts Section */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-amber-400 mb-3">
            <HelpCircle className="w-4 h-4" />
            <span>이야기가 잘 떠오르지 않는다면? (예시 선택하기)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className="text-left p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/50 hover:bg-white/10 transition-all group"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">{sample.icon}</span>
                  <span className="text-xs font-serif font-semibold text-slate-200 group-hover:text-amber-200">
                    {sample.title}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 font-serif italic line-clamp-1">
                  "{sample.text}"
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
