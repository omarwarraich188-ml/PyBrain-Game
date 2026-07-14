import React from 'react';
import { Particle } from '../types';

interface Props {
  particles: Particle[];
}

export const ParticleRenderer: React.FC<Props> = ({ particles }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map(p => {
        const opacity = Math.max(0, p.life);
        const scale = p.type === 'text' ? 1 + (1 - p.life) * 0.5 : p.life;

        if (p.type === 'text') {
          return (
            <div
              key={p.id}
              className="absolute font-black text-2xl"
              style={{
                left: p.x,
                top: p.y,
                opacity,
                transform: `translate(-50%, -50%) scale(${scale})`,
                color: p.color,
                textShadow: `0 0 10px ${p.color}`,
                willChange: 'transform, opacity',
              }}
            >
              {p.text}
            </div>
          );
        }

        if (p.type === 'ring') {
          const ringScale = (1 - p.life) * 3;
          return (
            <div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: p.x,
                top: p.y,
                width: 40,
                height: 40,
                opacity: opacity * 0.5,
                transform: `translate(-50%, -50%) scale(${ringScale})`,
                border: `2px solid ${p.color}`,
                willChange: 'transform, opacity',
              }}
            />
          );
        }

        if (p.type === 'confetti') {
          return (
            <div
              key={p.id}
              className="absolute"
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size * 0.6,
                opacity,
                transform: `translate(-50%, -50%) rotate(${p.rotation}deg) scale(${scale})`,
                backgroundColor: p.color,
                borderRadius: '1px',
                willChange: 'transform, opacity',
              }}
            />
          );
        }

        return (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.x,
              top: p.y,
              width: p.size * scale,
              height: p.size * scale,
              opacity,
              transform: 'translate(-50%, -50%)',
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              willChange: 'transform, opacity',
            }}
          />
        );
      })}
    </div>
  );
};
