import { useState, useCallback, useRef, useEffect } from 'react';

export function useScreenShake() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const shakeRef = useRef({ intensity: 0, duration: 0, elapsed: 0, active: false });
  const rafRef = useRef<number>(0);

  const shake = useCallback((intensity: number = 8, duration: number = 300) => {
    shakeRef.current = {
      intensity,
      duration,
      elapsed: 0,
      active: true,
    };
  }, []);

  useEffect(() => {
    let lastTime = performance.now();

    const update = (time: number) => {
      const dt = time - lastTime;
      lastTime = time;

      if (shakeRef.current.active) {
        shakeRef.current.elapsed += dt;
        const progress = shakeRef.current.elapsed / shakeRef.current.duration;

        if (progress >= 1) {
          shakeRef.current.active = false;
          setOffset({ x: 0, y: 0 });
        } else {
          const decay = 1 - progress;
          const int = shakeRef.current.intensity * decay;
          setOffset({
            x: (Math.random() - 0.5) * 2 * int,
            y: (Math.random() - 0.5) * 2 * int,
          });
        }
      }

      rafRef.current = requestAnimationFrame(update);
    };

    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return { offset, shake };
}
