export type RoomId = 'technology' | 'medicine' | 'space' | 'environment' | 'transport' | 'society';
export type Status = 'historical' | 'fictional';
export type Locale = 'en' | 'fr' | 'ar';
export type ThemePreference = 'light' | 'dark' | 'system';

export interface Room {
  id: RoomId;
  name: string;
  short: string;
  description: string;
  intro: string;
}

export interface Invention {
  id: string;
  name: string;
  room: RoomId;
  year: number;
  status: Status;
  creator: string;
  description: string;
  context: string;
  impact: string;
}

export interface Question {
  question: string;
  options: readonly string[];
  answer: number;
  explanation: string;
}

export interface Period {
  id: string;
  from: number;
  to: number;
}
