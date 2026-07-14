import React from 'react';

interface Props {
  score: number;
  level: number;
  lives: number;
  maxLives: number;
  combo: number;
  timeLeft: number;
  maxTime: number;
  onPause: () => void;
  questionsAnswered: number;
}

export const GameHUD: React.FC<Props> = ({
  score, level, lives, maxLives, combo, timeLeft, maxTime, onPause, questionsAnswered,
}) => {
  const timePercent = (timeLeft / maxTime) * 100;
  const isLowTime = timeLeft <= 5;
  const isCriticalTime = timeLeft <= 3;

  return (
    <div className="w-full max-w-2xl mx-auto px-3 py-2">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          {/* Score */}
          <div className="text-left">
            <div className="text-[10px] uppercase tracking-wider text-gray-500 font-mono">Score</div>
            <div className="text-xl sm:text-2xl font-black text-white tabular-nums leading-tight">
              {score.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Level & Question */}
        <div className="text-center">
          <div className="text-[10px] uppercase tracking-wider text-gray-500 font-mono">Level {level}</div>
          <div className="text-xs text-gray-400 font-mono">Q#{questionsAnswered + 1}</div>
        </div>

        {/* Lives and Pause */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: maxLives }).map((_, i) => (
              <span
                key={i}
                className={`text-lg sm:text-xl transition-all duration-300 ${
                  i < lives ? 'scale-100 opacity-100' : 'scale-75 opacity-30 grayscale'
                }`}
                style={i < lives ? { filter: 'drop-shadow(0 0 4px #ff6b6b)' } : undefined}
              >
                ❤️
              </span>
            ))}
          </div>
          <button
            onClick={onPause}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-800/80 border border-gray-700 
              hover:bg-gray-700 active:scale-90 transition-all text-gray-400 hover:text-white text-sm"
            title="Pause (Esc)"
          >
            ⏸
          </button>
        </div>
      </div>

      {/* Timer bar */}
      <div className="relative h-2 rounded-full bg-gray-800 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-100 ${
            isCriticalTime
              ? 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.7)]'
              : isLowTime
              ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]'
              : 'bg-gradient-to-r from-green-400 to-cyan-400'
          }`}
          style={{
            width: `${timePercent}%`,
            animation: isCriticalTime ? 'pulse 0.5s ease-in-out infinite' : undefined,
          }}
        />
      </div>

      {/* Combo indicator */}
      {combo > 1 && (
        <div className="mt-1 text-center">
          <span
            className={`inline-block font-black text-sm px-3 py-0.5 rounded-full
              ${combo >= 5 ? 'bg-purple-500/20 text-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.3)]' :
                combo >= 3 ? 'bg-orange-500/20 text-orange-400' :
                'bg-yellow-500/20 text-yellow-400'}`}
            style={{
              animation: 'popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            🔥 {combo}x Combo {combo >= 5 ? '• UNSTOPPABLE!' : combo >= 3 ? '• ON FIRE!' : ''}
          </span>
        </div>
      )}
    </div>
  );
};
