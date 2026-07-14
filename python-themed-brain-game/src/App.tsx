import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState } from './types';
import { getRandomChallenge } from './challenges';
import { useParticles } from './hooks/useParticles';
import { useScreenShake } from './hooks/useScreenShake';
import { useSound } from './hooks/useSound';
import { useHighScores } from './hooks/useHighScores';
import { ParticleRenderer } from './components/ParticleRenderer';
import { StartScreen } from './components/StartScreen';
import { GameHUD } from './components/GameHUD';
import { ChallengeCard } from './components/ChallengeCard';
import { PauseScreen } from './components/PauseScreen';
import { GameOverScreen } from './components/GameOverScreen';

const MAX_LIVES = 3;
const BASE_TIME = 20;
const MIN_TIME = 8;
const POINTS_BASE = 100;
const LEVEL_THRESHOLD = 5;

export default function App() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(MAX_LIVES);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const [timeLeft, setTimeLeft] = useState(BASE_TIME);
  const [maxTime, setMaxTime] = useState(BASE_TIME);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeUpHandledRef = useRef(false);

  const [currentChallenge, setCurrentChallenge] = useState<ReturnType<typeof getRandomChallenge>['challenge'] | null>(null);
  const [showResult, setShowResult] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);
  const usedChallengesRef = useRef<Set<number>>(new Set());

  const [flashColor, setFlashColor] = useState<string | null>(null);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const { particles, spawnCorrectEffect, spawnWrongEffect, spawnComboEffect, updateParticles, clearParticles } = useParticles();
  const { offset, shake } = useScreenShake();
  const sound = useSound();
  const { scores: highScores, addScore, isHighScore, clearScores } = useHighScores();

  // Keep refs for values needed in timer callback
  const isAnsweringRef = useRef(false);
  const livesRef = useRef(MAX_LIVES);
  const levelRef = useRef(1);

  useEffect(() => { isAnsweringRef.current = isAnswering; }, [isAnswering]);
  useEffect(() => { livesRef.current = lives; }, [lives]);
  useEffect(() => { levelRef.current = level; }, [level]);

  // Particle animation loop
  useEffect(() => {
    if (particles.length === 0) return;
    const frame = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(frame);
  }, [particles, updateParticles]);

  const flashScreen = useCallback((color: string) => {
    setFlashColor(color);
    setTimeout(() => setFlashColor(null), 200);
  }, []);

  // Load next challenge
  const loadNextChallenge = useCallback(() => {
    const lvl = levelRef.current;
    const { challenge, index } = getRandomChallenge(lvl, usedChallengesRef.current);
    usedChallengesRef.current.add(index);
    setCurrentChallenge(challenge);
    setShowResult(null);
    setIsCorrect(null);
    setIsAnswering(false);
    timeUpHandledRef.current = false;

    const time = Math.max(MIN_TIME, BASE_TIME - (lvl - 1) * 1.5 + (challenge.difficulty === 1 ? 2 : challenge.difficulty === 3 ? -2 : 0));
    setTimeLeft(time);
    setMaxTime(time);
  }, []);

  // Handle time up
  const doTimeUp = useCallback(() => {
    if (isAnsweringRef.current || timeUpHandledRef.current) return;
    timeUpHandledRef.current = true;
    setIsAnswering(true);
    setShowResult(-1);
    setIsCorrect(false);
    setCombo(0);

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    spawnWrongEffect(cx, cy);
    shake(12, 400);
    sound.playWrong();
    flashScreen('#ff6b6b');

    setLives(prev => {
      const newLives = prev - 1;
      if (newLives <= 0) {
        setTimeout(() => {
          setGameState('gameover');
          sound.playGameOver();
        }, 1200);
      } else {
        setTimeout(loadNextChallenge, 1500);
      }
      return newLives;
    });
    setQuestionsAnswered(q => q + 1);
  }, [spawnWrongEffect, shake, sound, flashScreen, loadNextChallenge]);

  // Timer countdown
  useEffect(() => {
    if (gameState !== 'playing' || isAnswering) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        const next = +(prev - 0.1).toFixed(1);
        // Tick sounds at whole seconds
        if (next === 5 || next === 4 || next === 3 || next === 2 || next === 1) {
          sound.playTick();
        }
        if (next <= 0) {
          doTimeUp();
          return 0;
        }
        return next;
      });
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, isAnswering, sound, doTimeUp]);

  // Handle answer
  const handleAnswer = useCallback((index: number, element: HTMLElement | null) => {
    if (isAnswering || !currentChallenge || gameState !== 'playing') return;
    setIsAnswering(true);
    sound.playClick();

    const correct = index === currentChallenge.correctIndex;
    setShowResult(index);
    setIsCorrect(correct);

    const rect = element?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    if (correct) {
      setCombo(prevCombo => {
        const newCombo = prevCombo + 1;
        setMaxCombo(prev => Math.max(prev, newCombo));

        const timeBonus = Math.ceil(timeLeft * 10);
        const comboMultiplier = 1 + (newCombo - 1) * 0.25;
        const difficultyMultiplier = currentChallenge.difficulty;
        const points = Math.ceil((POINTS_BASE + timeBonus) * comboMultiplier * difficultyMultiplier);
        setScore(prev => prev + points);

        if (newCombo >= 3 && newCombo % 2 === 1) {
          setTimeout(() => {
            spawnComboEffect(window.innerWidth / 2, window.innerHeight / 3, newCombo);
            sound.playCombo();
            shake(6, 200);
          }, 200);
        }

        return newCombo;
      });

      setCorrectAnswers(prev => prev + 1);
      spawnCorrectEffect(x, y);
      shake(4, 150);
      sound.playCorrect();
      flashScreen('#4ecdc4');

      setQuestionsAnswered(prev => {
        const newAnswered = prev + 1;
        if (newAnswered > 0 && newAnswered % LEVEL_THRESHOLD === 0) {
          setTimeout(() => {
            setLevel(l => {
              const nl = l + 1;
              levelRef.current = nl;
              return nl;
            });
            setShowLevelUp(true);
            sound.playLevelUp();
            shake(8, 300);
            flashScreen('#6c5ce7');
            setTimeout(() => setShowLevelUp(false), 2000);
          }, 600);
        }
        return newAnswered;
      });

      setTimeout(loadNextChallenge, 1500);
    } else {
      setCombo(0);
      spawnWrongEffect(x, y);
      shake(12, 400);
      sound.playWrong();
      flashScreen('#ff6b6b');

      setLives(prev => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          setTimeout(() => {
            setGameState('gameover');
            sound.playGameOver();
          }, 1200);
        } else {
          setTimeout(loadNextChallenge, 1500);
        }
        return newLives;
      });

      setQuestionsAnswered(prev => prev + 1);
    }
  }, [isAnswering, currentChallenge, gameState, timeLeft, sound,
    spawnCorrectEffect, spawnWrongEffect, spawnComboEffect, shake, flashScreen, loadNextChallenge]);

  // Start game
  const startGame = useCallback(() => {
    setGameState('playing');
    setScore(0);
    setLevel(1);
    levelRef.current = 1;
    setLives(MAX_LIVES);
    livesRef.current = MAX_LIVES;
    setCombo(0);
    setMaxCombo(0);
    setQuestionsAnswered(0);
    setCorrectAnswers(0);
    usedChallengesRef.current.clear();
    clearParticles();
    timeUpHandledRef.current = false;
    sound.playClick();

    // Load first challenge after state reset
    const { challenge, index } = getRandomChallenge(1, usedChallengesRef.current);
    usedChallengesRef.current.add(index);
    setCurrentChallenge(challenge);
    setShowResult(null);
    setIsCorrect(null);
    setIsAnswering(false);

    const time = Math.max(MIN_TIME, BASE_TIME + (challenge.difficulty === 1 ? 2 : challenge.difficulty === 3 ? -2 : 0));
    setTimeLeft(time);
    setMaxTime(time);
  }, [clearParticles, sound]);

  const pauseGame = useCallback(() => {
    setGameState('paused');
  }, []);

  const resumeGame = useCallback(() => {
    setGameState('playing');
    sound.playClick();
  }, [sound]);

  const quitToMenu = useCallback(() => {
    setGameState('menu');
    clearParticles();
    sound.playClick();
  }, [clearParticles, sound]);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (gameState === 'playing') pauseGame();
        else if (gameState === 'paused') resumeGame();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [gameState, pauseGame, resumeGame]);

  const handleSaveScore = useCallback((name: string) => {
    addScore(name, score, level);
  }, [addScore, score, level]);

  return (
    <div
      className="min-h-screen bg-[#0a0e17] text-white overflow-hidden relative select-none"
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
      }}
    >
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0e17] via-[#0d1525] to-[#0a1628] pointer-events-none" />
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: `
          linear-gradient(rgba(78, 205, 196, 1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(78, 205, 196, 1) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
      }} />

      {/* Flash overlay */}
      {flashColor && (
        <div
          className="fixed inset-0 z-30 pointer-events-none"
          style={{
            backgroundColor: flashColor,
            opacity: 0.15,
            animation: 'flashOut 0.2s ease-out forwards',
          }}
        />
      )}

      {/* Particles */}
      <ParticleRenderer particles={particles} />

      {/* Level up notification */}
      {showLevelUp && (
        <div className="fixed inset-x-0 top-20 z-50 flex justify-center pointer-events-none">
          <div
            className="bg-purple-500/20 border border-purple-500/40 rounded-2xl px-8 py-4 backdrop-blur-sm"
            style={{ animation: 'levelUp 2s ease-out forwards' }}
          >
            <div className="text-3xl sm:text-4xl font-black text-purple-400 text-center">
              ⚡ LEVEL {level} ⚡
            </div>
            <div className="text-purple-300 text-sm text-center mt-1">Difficulty increased!</div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {gameState === 'menu' && (
          <StartScreen onStart={startGame} highScores={highScores} onClearScores={clearScores} />
        )}

        {(gameState === 'playing' || gameState === 'paused') && currentChallenge && (
          <div className="flex-1 flex flex-col p-3 sm:p-4">
            <GameHUD
              score={score}
              level={level}
              lives={lives}
              maxLives={MAX_LIVES}
              combo={combo}
              timeLeft={timeLeft}
              maxTime={maxTime}
              onPause={pauseGame}
              questionsAnswered={questionsAnswered}
            />
            <div className="flex-1 flex items-start sm:items-center justify-center pt-2 sm:pt-0 pb-4">
              <ChallengeCard
                challenge={currentChallenge}
                onAnswer={handleAnswer}
                disabled={isAnswering}
                showResult={showResult}
                isCorrect={isCorrect}
              />
            </div>
          </div>
        )}

        {gameState === 'paused' && (
          <PauseScreen onResume={resumeGame} onQuit={quitToMenu} score={score} level={level} />
        )}

        {gameState === 'gameover' && (
          <GameOverScreen
            score={score}
            level={level}
            questionsAnswered={questionsAnswered}
            correctAnswers={correctAnswers}
            maxCombo={maxCombo}
            isHighScore={isHighScore(score)}
            onRestart={startGame}
            onMenu={quitToMenu}
            onSaveScore={handleSaveScore}
          />
        )}
      </div>
    </div>
  );
}
