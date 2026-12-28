export type QuizMode = 'capital' | 'location' | 'capital-pin';

export type Screen = 'home' | 'quiz' | 'summary';

export interface Country {
  cca3: string;
  ccn3: string;
  nameRu: string;
  nameEn: string;
  capitalRu: string;
  capitalEn: string;
  capitalNote?: string;
  region: string;
  flag: string;
  latlng: [number, number];
  capitalCoords: [number, number];
}

export interface QuizQuestion {
  country: Country;
  options: Country[]; // 4 options for capital choice
}

export interface QuestionResult {
  question: QuizQuestion;
  mode: QuizMode;
  capitalCorrect: boolean;
  locationCorrect?: boolean; // only used in 'location' mode
  selectedCapitalCca3: string;
  clickedLocationCca3?: string;
}

export interface Stats {
  bestScore: number;
  bestTotal: number;
  gamesPlayed: number;
}
