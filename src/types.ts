export interface StarPoint {
  id: string;
  name: string;
  x: number; // percentage 0 - 100
  y: number; // percentage 0 - 100
  brightness: number; // 0.5 to 1.0
  description: string;
}

export type MusicPresetType = 'guitar' | 'piano' | 'musicbox' | 'flute';

export interface StarlightResult {
  id: string;
  createdAt: string;
  userText: string;
  emotionTag: string;
  nickname: string;
  letterTitle: string;
  letterBody: string;
  constellationName: string;
  constellationMeaning: string;
  constellationStars: StarPoint[];
  constellationConnections: [number, number][];
  poem: string[]; // 4 lines
  musicPreset: MusicPresetType;
  musicTitle: string;
  musicDescription: string;
  comfortTip: string;
  accentColor: string;
}

export interface PromptSample {
  id: string;
  category: string;
  icon: string;
  tag: string;
  title: string;
  text: string;
}
