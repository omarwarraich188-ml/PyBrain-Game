import React, { useEffect } from 'react';

interface Props {
  onResume: () => void;
  onQuit: () => void;
  score: number;
  level: number;
}

export const PauseScreen: React.FC<Props> = ({ onResume, onQuit, score, level }) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        onResume();
      }
      if (e.key === 'q' || e.key === 'Q') {
        onQuit();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onResume, onQuit]);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      style={{ animation: 'fadeIn 0.2s ease-out' }}>
      <div className="bg-gray-900/95 border border-gray-700 rounded-2xl p-6 sm:p-8 max-w-sm w-full text-center"
        style={{ animation: 'scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
        <div className="text-5xl mb-3">⏸️</div>
        <h2 className="text-2xl font-black text-white mb-1">PAUSED</h2>
        <p className="text-gray-500 font-mono text-sm mb-6">
          Score: {score.toLocaleString()} • Level {level}
        </p>

        <div className="space-y-3">
          <button
            onClick={onResume}
            className="w-full py-3.5 px-6 rounded-xl font-bold text-black
              bg-gradient-to-r from-green-400 to-cyan-400
              hover:from-green-300 hover:to-cyan-300
              active:scale-95 transition-all duration-150
              shadow-lg shadow-green-500/25"
          >
            ▶ Resume
          </button>
          <button
            onClick={onQuit}
            className="w-full py-3 px-6 rounded-xl font-semibold text-gray-400
              bg-gray-800 border border-gray-700
              hover:bg-gray-700 hover:text-gray-200
              active:scale-95 transition-all duration-150"
          >
            ✕ Quit to Menu
          </button>
        </div>

        <div className="mt-4 text-gray-600 text-xs font-mono">
          Press <kbd className="px-1 py-0.5 bg-gray-800 rounded border border-gray-700">ESC</kbd> to resume •
          <kbd className="px-1 py-0.5 bg-gray-800 rounded border border-gray-700 ml-1">Q</kbd> to quit
        </div>
      </div>
    </div>
  );
};
