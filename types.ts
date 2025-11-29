

export enum ZineSection {
  INTRO = 'INTRO',
  SKIN = 'SKIN',
  SLICE = 'SLICE',
  CORE = 'CORE',
  OUTRO = 'OUTRO'
}

export interface BookMovieItem {
  id: string;
  title: string;
  authorOrDirector: string;
  type: 'book' | 'movie' | 'music';
  rating: number; // 1-5
  comment: string;
  fullReview?: string; // Detailed thoughts
  tags?: string[]; // Keywords
}

export interface TimelineEvent {
  id: string;
  month: string;
  title: string;
  description: string;
  isFirstExperience: boolean;
  isChallenge: boolean;
  images: string[];
  rotation: string;
  tapeColor: string;
  handwrittenNote?: string;
  location?: string;
}

export interface ChartDataPoint {
  subject: string;
  A: number; // e.g., Joy
  B: number; // e.g., Time Spent
  fullMark: number;
}

export interface HobbyItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  stats: string; // e.g. "50 Books"
  description: string;
  isNew: boolean;
  images?: string[]; // User uploaded snippets
}

export interface DiaryEntry {
  id: string; // Added ID for better state management
  month: string;
  day: number;
  content: string;
  moodColor: string;
  image?: string; // Added image support
}

export interface MusicItem {
  rank: number;
  title: string;
  artist: string;
}

// Gemini Types
export interface OracleResponse {
  category: 'SKIN' | 'SLICE' | 'CORE';
  reasoning: string;
  advice: string;
}