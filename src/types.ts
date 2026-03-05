export interface Option {
  text: string;
  points: number;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Profile {
  id: string;
  name: string;
  diagnosis: string;
  strengths: string[];
  weaknesses: string[];
  message: string;
  minScore: number;
  maxScore: number;
}
