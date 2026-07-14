import { useState, useCallback } from 'react';
import { HighScore } from '../types';

const STORAGE_KEY = 'pybrain_highscores';
const MAX_SCORES = 10;

function loadScores(): HighScore[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveScores(scores: HighScore[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  } catch {
    // Silent fail
  }
}

export function useHighScores() {
  const [scores, setScores] = useState<HighScore[]>(loadScores);

  const addScore = useCallback((name: string, score: number, level: number): number => {
    const newScore: HighScore = {
      name,
      score,
      level,
      date: new Date().toLocaleDateString(),
    };

    const updated = [...loadScores(), newScore]
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_SCORES);

    saveScores(updated);
    setScores(updated);

    return updated.findIndex(s => s === newScore);
  }, []);

  const isHighScore = useCallback((score: number): boolean => {
    const current = loadScores();
    if (current.length < MAX_SCORES) return true;
    return score > (current[current.length - 1]?.score || 0);
  }, []);

  const clearScores = useCallback(() => {
    saveScores([]);
    setScores([]);
  }, []);

  return { scores, addScore, isHighScore, clearScores };
}
