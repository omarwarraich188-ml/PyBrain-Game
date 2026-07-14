export type GameState = 'menu' | 'playing' | 'paused' | 'gameover';

export type ChallengeType = 
  | 'find_bug' 
  | 'predict_output' 
  | 'fill_blank' 
  | 'pattern_match'
  | 'operator_puzzle'
  | 'sort_lines';

export interface Challenge {
  type: ChallengeType;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  difficulty: number;
  explanation: string;
  timeBonus: number;
}

export interface HighScore {
  name: string;
  score: number;
  level: number;
  date: string;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  type: 'spark' | 'text' | 'ring' | 'confetti';
  text?: string;
  rotation?: number;
  rotationSpeed?: number;
}

export interface ScreenShake {
  intensity: number;
  duration: number;
  startTime: number;
}
