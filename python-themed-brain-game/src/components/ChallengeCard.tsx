import React, { useState, useEffect, useCallback } from 'react';
import { Challenge } from '../types';
import { getChallengeTypeLabel, getChallengeTypeColor } from '../challenges';

interface Props {
  challenge: Challenge;
  onAnswer: (index: number, element: HTMLElement | null) => void;
  disabled: boolean;
  showResult: number | null; // index of selected answer, null if not answered
  isCorrect: boolean | null;
}

export const ChallengeCard: React.FC<Props> = ({ challenge, onAnswer, disabled, showResult, isCorrect }) => {
  const [selectedKey, setSelectedKey] = useState<number | null>(null);
  const [enterAnim, setEnterAnim] = useState(true);
  const btnRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setEnterAnim(true);
    setSelectedKey(null);
    const t = setTimeout(() => setEnterAnim(false), 400);
    return () => clearTimeout(t);
  }, [challenge]);

  // Keyboard controls 1-4
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (disabled) return;
    const num = parseInt(e.key);
    if (num >= 1 && num <= challenge.options.length) {
      const idx = num - 1;
      setSelectedKey(idx);
      onAnswer(idx, btnRefs.current[idx]);
    }
  }, [disabled, challenge.options.length, onAnswer]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  const typeColor = getChallengeTypeColor(challenge.type);

  return (
    <div
      className={`w-full max-w-2xl mx-auto transition-all duration-300 ${
        enterAnim ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Challenge type badge */}
      <div className="flex items-center justify-between mb-3 px-1">
        <span
          className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider"
          style={{ 
            backgroundColor: `${typeColor}20`, 
            color: typeColor,
            border: `1px solid ${typeColor}40`,
          }}
        >
          {getChallengeTypeLabel(challenge.type)}
        </span>
        <span className="text-xs text-gray-500 font-mono">
          {'⭐'.repeat(challenge.difficulty)}
        </span>
      </div>

      {/* Question */}
      <div className="bg-gray-900/90 border border-gray-700/50 rounded-xl p-4 mb-4 backdrop-blur-sm">
        <h2 className="text-base sm:text-lg font-bold text-gray-100 leading-relaxed">
          {challenge.question}
        </h2>

        {/* Code block */}
        {challenge.code && (
          <pre className="mt-3 bg-[#0d1117] border border-gray-800 rounded-lg p-3 sm:p-4 
            font-mono text-xs sm:text-sm text-green-400 overflow-x-auto leading-relaxed
            scrollbar-thin scrollbar-thumb-gray-700">
            {challenge.code.split('\n').map((line, i) => (
              <div key={i} className="flex">
                <span className="text-gray-600 select-none w-6 sm:w-8 text-right mr-3 shrink-0">{i + 1}</span>
                <span className="whitespace-pre">{highlightCode(line)}</span>
              </div>
            ))}
          </pre>
        )}
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
        {challenge.options.map((option, i) => {
          const isSelected = showResult === i;
          const isCorrectAnswer = showResult !== null && i === challenge.correctIndex;
          const isWrongSelected = isSelected && !isCorrect;

          let bgClass = 'bg-gray-800/80 border-gray-700 hover:bg-gray-700/80 hover:border-gray-600';
          let textClass = 'text-gray-200';

          if (showResult !== null) {
            if (isCorrectAnswer) {
              bgClass = 'bg-green-500/20 border-green-500/60 shadow-[0_0_15px_rgba(34,197,94,0.2)]';
              textClass = 'text-green-400';
            } else if (isWrongSelected) {
              bgClass = 'bg-red-500/20 border-red-500/60 shadow-[0_0_15px_rgba(239,68,68,0.2)]';
              textClass = 'text-red-400';
            } else {
              bgClass = 'bg-gray-800/40 border-gray-800';
              textClass = 'text-gray-600';
            }
          }

          return (
            <button
              key={i}
              ref={el => { btnRefs.current[i] = el; }}
              onClick={(e) => {
                if (!disabled) {
                  setSelectedKey(i);
                  onAnswer(i, e.currentTarget);
                }
              }}
              disabled={disabled}
              className={`relative flex items-start gap-3 p-3 sm:p-4 rounded-xl border text-left
                transition-all duration-200 active:scale-[0.97]
                ${bgClass} ${textClass}
                ${!disabled ? 'cursor-pointer' : 'cursor-default'}
                ${selectedKey === i && showResult === null ? 'ring-2 ring-cyan-400/50' : ''}
              `}
            >
              {/* Number key hint */}
              <span className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold
                ${showResult !== null && isCorrectAnswer ? 'bg-green-500/30 text-green-400' :
                  showResult !== null && isWrongSelected ? 'bg-red-500/30 text-red-400' :
                  'bg-gray-700/80 text-gray-400'}`}>
                {i + 1}
              </span>
              <span className="font-mono text-sm leading-relaxed pt-0.5">{option}</span>
              
              {/* Result icon */}
              {showResult !== null && isCorrectAnswer && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xl animate-bounce">✅</span>
              )}
              {isWrongSelected && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xl">❌</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {showResult !== null && (
        <div
          className={`mt-4 p-3 rounded-xl border text-sm font-mono leading-relaxed
            ${isCorrect 
              ? 'bg-green-500/10 border-green-500/30 text-green-400' 
              : 'bg-red-500/10 border-red-500/30 text-red-400'}`}
          style={{ animation: 'slideUp 0.3s ease-out' }}
        >
          <span className="font-bold">{isCorrect ? '✓ Correct! ' : showResult === -1 ? '⏰ Time\'s Up! ' : '✗ Wrong! '}</span>
          {challenge.explanation}
        </div>
      )}
    </div>
  );
};

function highlightCode(line: string): React.ReactNode {
  // Simple Python syntax highlighting
  const comments = /(#.*$)/g;
  const blanks = /(___)/g;

  // Check for blanks first (fill-in-the-blank)
  if (blanks.test(line)) {
    const parts = line.split('___');
    return (
      <>
        {parts.map((part: string, i: number) => (
          <React.Fragment key={i}>
            <span>{part}</span>
            {i < parts.length - 1 && (
              <span className="bg-yellow-500/30 text-yellow-400 px-2 py-0.5 rounded border border-yellow-500/50 animate-pulse">???</span>
            )}
          </React.Fragment>
        ))}
      </>
    );
  }

  // Simple highlighting - just return colored spans
  const hasComment = line.match(comments);
  if (hasComment) {
    const idx = line.indexOf('#');
    return (
      <>
        <span>{highlightInner(line.substring(0, idx))}</span>
        <span className="text-gray-500 italic">{line.substring(idx)}</span>
      </>
    );
  }

  return highlightInner(line);
}

function highlightInner(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const keywords = ['def', 'class', 'if', 'else', 'elif', 'for', 'while', 'return', 'import', 'from', 'as', 'with', 'try', 'except', 'finally', 'raise', 'yield', 'lambda', 'and', 'or', 'not', 'in', 'is', 'del', 'pass', 'break', 'continue', 'global', 'nonlocal', 'assert', 'match', 'case'];
  const builtins = ['True', 'False', 'None', 'print', 'range', 'len', 'self', 'type', 'bool', 'list', 'dict', 'set', 'int', 'float', 'str', 'open', 'time'];

  // Very simple tokenization
  const regex = /("[^"]*"|'[^']*'|\b\w+\b|\d+\.?\d*|[^\w\s]|\s+)/g;
  let match;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    const token = match[0];
    if (token.startsWith('"') || token.startsWith("'")) {
      parts.push(<span key={key++} className="text-amber-400">{token}</span>);
    } else if (keywords.includes(token)) {
      parts.push(<span key={key++} className="text-purple-400 font-semibold">{token}</span>);
    } else if (builtins.includes(token)) {
      parts.push(<span key={key++} className="text-cyan-400">{token}</span>);
    } else if (/^\d/.test(token)) {
      parts.push(<span key={key++} className="text-orange-400">{token}</span>);
    } else {
      parts.push(<span key={key++}>{token}</span>);
    }
  }

  return <>{parts}</>;
}
