import React, { useState, useEffect } from 'react';
import { HighScore } from '../types';

interface Props {
  onStart: () => void;
  highScores: HighScore[];
  onClearScores: () => void;
}

const TIPS = [
  "Debug Python code like a pro 🐍",
  "Predict outputs, find bugs, fill blanks",
  "Combo streaks = massive points 🔥",
  "Wrong answers lose a life ❤️",
  "Timer ticks down — think fast!",
  "Each level gets harder 📈",
];

export const StartScreen: React.FC<Props> = ({ onStart, highScores, onClearScores }) => {
  const [showScores, setShowScores] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(i => (i + 1) % TIPS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 1500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (showScores) setShowScores(false);
        else onStart();
      }
      if (e.key === 'h' || e.key === 'H') setShowScores(s => !s);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onStart, showScores]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(78, 205, 196, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(78, 205, 196, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          animation: 'gridMove 20s linear infinite',
        }} />
      </div>

      {/* Floating code symbols */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['def', 'if', 'for', 'class', 'import', 'return', 'yield', 'lambda', '{}', '[]', '#', '=>'].map((sym, i) => (
          <div
            key={i}
            className="absolute text-green-500/10 font-mono text-2xl font-bold"
            style={{
              left: `${(i * 8.3) % 100}%`,
              top: `${(i * 13.7) % 100}%`,
              animation: `float ${5 + i * 0.7}s ease-in-out infinite ${i * 0.3}s`,
            }}
          >
            {sym}
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-lg w-full">
        {/* Logo */}
        <div className="mb-2">
          <div className="text-6xl sm:text-7xl mb-2 select-none" style={{ filter: 'drop-shadow(0 0 20px rgba(78, 205, 196, 0.5))' }}>
            🧠
          </div>
          <h1 className="text-5xl sm:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Py
            </span>
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Brain
            </span>
          </h1>
          <div className="text-sm sm:text-base text-gray-400 mt-2 font-mono tracking-widest uppercase">
            Code Debugger Challenge
          </div>
        </div>

        {/* Terminal-style tip */}
        <div className="bg-gray-900/80 border border-gray-700 rounded-lg px-4 py-3 my-6 font-mono text-sm text-left mx-auto max-w-sm">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="text-gray-500 text-xs ml-2">tips.py</span>
          </div>
          <div className="text-green-400 transition-all duration-500" key={tipIndex}>
            <span className="text-gray-500">{'>>> '}</span>{TIPS[tipIndex]}
          </div>
        </div>

        {!showScores ? (
          <div className="space-y-3">
            <button
              onClick={onStart}
              className={`w-full max-w-xs mx-auto block py-4 px-8 rounded-xl font-bold text-lg text-black
                bg-gradient-to-r from-green-400 to-cyan-400 
                hover:from-green-300 hover:to-cyan-300
                active:scale-95 transition-all duration-150
                shadow-lg shadow-green-500/25
                ${pulse ? 'scale-105 shadow-green-500/40' : 'scale-100'}
              `}
            >
              ▶ START GAME
            </button>

            <button
              onClick={() => setShowScores(true)}
              className="w-full max-w-xs mx-auto block py-3 px-6 rounded-xl font-semibold text-gray-300
                bg-gray-800/80 border border-gray-700
                hover:bg-gray-700/80 hover:border-gray-600
                active:scale-95 transition-all duration-150"
            >
              🏆 High Scores
            </button>

            <div className="text-gray-600 text-xs mt-6 font-mono space-y-1">
              <p>⌨️ Press <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400 border border-gray-700">ENTER</kbd> to start</p>
              <p>📱 Touch-friendly controls</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-4">
              <h2 className="text-xl font-bold text-yellow-400 mb-3">🏆 High Scores</h2>
              {highScores.length === 0 ? (
                <p className="text-gray-500 py-4 font-mono text-sm">No scores yet. Be the first!</p>
              ) : (
                <div className="space-y-1">
                  {highScores.map((s, i) => (
                    <div key={i} className={`flex items-center gap-3 py-1.5 px-2 rounded font-mono text-sm
                      ${i === 0 ? 'bg-yellow-500/10 text-yellow-400' : i === 1 ? 'bg-gray-500/10 text-gray-300' : i === 2 ? 'bg-orange-500/10 text-orange-400' : 'text-gray-500'}`}>
                      <span className="w-6 text-right">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}</span>
                      <span className="flex-1 text-left truncate">{s.name}</span>
                      <span className="font-bold">{s.score.toLocaleString()}</span>
                      <span className="text-xs opacity-60">Lv.{s.level}</span>
                    </div>
                  ))}
                </div>
              )}
              {highScores.length > 0 && (
                <button
                  onClick={onClearScores}
                  className="mt-3 text-xs text-gray-600 hover:text-red-400 transition-colors font-mono"
                >
                  [clear scores]
                </button>
              )}
            </div>
            <button
              onClick={() => setShowScores(false)}
              className="w-full max-w-xs mx-auto block py-3 px-6 rounded-xl font-semibold text-gray-300
                bg-gray-800/80 border border-gray-700
                hover:bg-gray-700/80 active:scale-95 transition-all duration-150"
            >
              ← Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
