import { useState, useCallback } from 'react';
import { Particle } from '../types';

let particleId = 0;

export function useParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  const spawnParticles = useCallback((
    x: number,
    y: number,
    count: number,
    color: string,
    type: Particle['type'] = 'spark',
    text?: string
  ) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 2 + Math.random() * 6;
      newParticles.push({
        id: particleId++,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (type === 'text' ? 3 : 0),
        life: 1,
        maxLife: 0.6 + Math.random() * 0.6,
        color,
        size: type === 'confetti' ? 4 + Math.random() * 6 : 3 + Math.random() * 5,
        type,
        text,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 15,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  const spawnCorrectEffect = useCallback((x: number, y: number) => {
    const colors = ['#4ecdc4', '#44bd32', '#00d2d3', '#0abde3', '#10ac84'];
    colors.forEach(color => {
      spawnParticles(x, y, 5, color, 'spark');
    });
    spawnParticles(x, y - 20, 1, '#44bd32', 'text', '✓');
    spawnParticles(x, y, 8, '#ffd93d', 'confetti');
  }, [spawnParticles]);

  const spawnWrongEffect = useCallback((x: number, y: number) => {
    spawnParticles(x, y, 12, '#ff6b6b', 'spark');
    spawnParticles(x, y - 20, 1, '#ff6b6b', 'text', '✗');
  }, [spawnParticles]);

  const spawnComboEffect = useCallback((x: number, y: number, combo: number) => {
    const colors = ['#ffd93d', '#fd79a8', '#6c5ce7', '#e17055'];
    colors.forEach(color => {
      spawnParticles(x, y, 4, color, 'confetti');
    });
    spawnParticles(x, y - 40, 1, '#ffd93d', 'text', `🔥 x${combo}`);
  }, [spawnParticles]);

  const updateParticles = useCallback(() => {
    setParticles(prev => {
      const dt = 1 / 60;
      return prev
        .map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.15,
          vx: p.vx * 0.98,
          life: p.life - dt / p.maxLife,
          rotation: (p.rotation || 0) + (p.rotationSpeed || 0),
        }))
        .filter(p => p.life > 0);
    });
  }, []);

  const clearParticles = useCallback(() => {
    setParticles([]);
  }, []);

  return {
    particles,
    spawnParticles,
    spawnCorrectEffect,
    spawnWrongEffect,
    spawnComboEffect,
    updateParticles,
    clearParticles,
  };
}
