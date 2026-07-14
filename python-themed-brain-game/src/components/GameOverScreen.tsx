import React, { useState, useEffect, useRef } from 'react';

interface Props {
  score: number;
  level: number;
  questionsAnswered: number;
  correctAnswers: number;
  maxCombo: number;
  isHighScore: boolean;
  onRestart: () => void;
  onMenu: () => void;
  onSaveScore: (name: string) => void;
}

export const GameOverScreen: React.FC<Props> = ({
  score, level, questionsAnswered, correctAnswers, maxCombo,
  isHighScore, onRestart, onMenu, onSaveScore,
}) => {
  const [name, setName] = useState('');
  const [saved, setSaved] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const accuracy = questionsAnswered > 0 ? Math.round((correctAnswers / questionsAnswered) * 100) : 0;

  useEffect(() => {
    if (isHighScore && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 500);
    }
  }, [isHighScore]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !isHighScore) {
        onRestart();
      }
      if (e.key === 'Enter' && saved) {
        onRestart();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onRestart, isHighScore, saved]);

  const handleSave = () => {
    if (name.trim()) {
      onSaveScore(name.trim().substring(0, 15));
      setSaved(true);
    }
  };

  const getGrade = () => {
    if (accuracy >= 90) return { grade: 'S', color: 'text-yellow-400', label: '🐍 Python Master!' };
    if (accuracy >= 80) return { grade: 'A', color: 'text-green-400', label: '💻 Senior Dev' };
    if (accuracy >= 70) return { grade: 'B', color: 'text-cyan-400', label: '🔧 Mid Dev' };
    if (accuracy >= 60) return { grade: 'C', color: 'text-blue-400', label: '📚 Junior Dev' };
    return { grade: 'D', color: 'text-purple-400', label: '🌱 Apprentice' };
  };

  const { grade, color, label } = getGrade();

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
      style={{ animation: 'fadeIn 0.3s ease-out' }}>
      <div className="bg-gray-900/95 border border-gray-700 rounded-2xl p-5 sm:p-8 max-w-md w-full text-center overflow-y-auto max-h-[95vh]"
        style={{ animation: 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
        
        <div className="text-5xl mb-2">💀</div>
        <h2 className="text-3xl font-black text-white mb-1">GAME OVER</h2>
        
        {/* Grade */}
        <div className={`text-6xl font-black ${color} my-3`} 
          style={{ animation: 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both', textShadow: '0 0 30px currentColor' }}>
          {grade}
        </div>
        <div className="text-gray-400 text-sm mb-4">{label}</div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          {[
            { label: 'Score', value: score.toLocaleString(), icon: '⭐' },
            { label: 'Level', value: level.toString(), icon: '📊' },
            { label: 'Accuracy', value: `${accuracy}%`, icon: '🎯' },
            { label: 'Max Combo', value: `${maxCombo}x`, icon: '🔥' },
            { label: 'Answered', value: questionsAnswered.toString(), icon: '❓' },
            { label: 'Correct', value: correctAnswers.toString(), icon: '✅' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="bg-gray-800/60 rounded-lg p-2.5 border border-gray-700/50"
              style={{ animation: `slideUp 0.3s ease-out ${0.1 + i * 0.05}s both` }}
            >
              <div className="text-lg">{stat.icon}</div>
              <div className="text-white font-bold text-lg">{stat.value}</div>
              <div className="text-gray-500 text-[10px] uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* High Score Entry */}
        {isHighScore && !saved && (
          <div className="mb-5 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30"
            style={{ animation: 'popIn 0.4s ease-out 0.5s both' }}>
            <div className="text-yellow-400 font-bold text-sm mb-2">🏆 NEW HIGH SCORE!</div>
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSave()}
                placeholder="Your name..."
                maxLength={15}
                className="flex-1 px-3 py-2 rounded-lg bg-gray-900 border border-gray-600 text-white 
                  font-mono text-sm focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500/50"
              />
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg font-bold text-black bg-yellow-400 hover:bg-yellow-300
                  active:scale-95 transition-all text-sm"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {saved && (
          <div className="mb-4 text-green-400 font-mono text-sm animate-pulse">
            ✓ Score saved!
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2.5">
          <button
            onClick={onRestart}
            className="w-full py-3.5 px-6 rounded-xl font-bold text-black
              bg-gradient-to-r from-green-400 to-cyan-400
              hover:from-green-300 hover:to-cyan-300
              active:scale-95 transition-all duration-150
              shadow-lg shadow-green-500/25"
          >
            🔄 Play Again
          </button>
          <button
            onClick={onMenu}
            className="w-full py-3 px-6 rounded-xl font-semibold text-gray-400
              bg-gray-800 border border-gray-700
              hover:bg-gray-700 hover:text-gray-200
              active:scale-95 transition-all duration-150"
          >
            🏠 Main Menu
          </button>
        </div>

        <div className="mt-3 text-gray-600 text-xs font-mono">
          Press <kbd className="px-1 py-0.5 bg-gray-800 rounded border border-gray-700">ENTER</kbd> to play again
        </div>
      </div>
    </div>
  );
};
