import { useCallback, useRef } from 'react';

// Web Audio API based sound effects
export function useSound() {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return ctxRef.current;
  }, []);

  const playTone = useCallback((freq: number, duration: number, type: OscillatorType = 'square', volume: number = 0.1) => {
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Silently fail if audio not available
    }
  }, [getCtx]);

  const playCorrect = useCallback(() => {
    playTone(523, 0.1, 'square', 0.08);
    setTimeout(() => playTone(659, 0.1, 'square', 0.08), 80);
    setTimeout(() => playTone(784, 0.15, 'square', 0.08), 160);
  }, [playTone]);

  const playWrong = useCallback(() => {
    playTone(200, 0.15, 'sawtooth', 0.06);
    setTimeout(() => playTone(150, 0.2, 'sawtooth', 0.06), 100);
  }, [playTone]);

  const playClick = useCallback(() => {
    playTone(800, 0.05, 'square', 0.04);
  }, [playTone]);

  const playCombo = useCallback(() => {
    playTone(523, 0.08, 'square', 0.06);
    setTimeout(() => playTone(659, 0.08, 'square', 0.06), 60);
    setTimeout(() => playTone(784, 0.08, 'square', 0.06), 120);
    setTimeout(() => playTone(1047, 0.15, 'square', 0.08), 180);
  }, [playTone]);

  const playTick = useCallback(() => {
    playTone(1200, 0.02, 'sine', 0.03);
  }, [playTone]);

  const playGameOver = useCallback(() => {
    playTone(400, 0.2, 'square', 0.08);
    setTimeout(() => playTone(350, 0.2, 'square', 0.08), 200);
    setTimeout(() => playTone(300, 0.2, 'square', 0.08), 400);
    setTimeout(() => playTone(200, 0.4, 'sawtooth', 0.06), 600);
  }, [playTone]);

  const playLevelUp = useCallback(() => {
    const notes = [523, 587, 659, 784, 880, 1047];
    notes.forEach((note, i) => {
      setTimeout(() => playTone(note, 0.1, 'square', 0.06), i * 60);
    });
  }, [playTone]);

  return { playCorrect, playWrong, playClick, playCombo, playTick, playGameOver, playLevelUp };
}
