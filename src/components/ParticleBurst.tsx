import React, { useMemo } from 'react';

interface ParticleBurstProps {
  triggerKey: string | number;
}

const SPARK_COLORS = ['#059669', '#10B981', '#1E3A8A', '#D97706', '#0284C7'];

export const ParticleBurst: React.FC<ParticleBurstProps> = ({ triggerKey }) => {
  const particles = useMemo(() => {
    const count = 14;
    return Array.from({ length: count }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / count + (idx % 2 === 0 ? 0.1 : -0.1);
      const distance = 28 + (idx % 3) * 18;
      return {
        id: `${triggerKey}-${idx}`,
        tx: `${Math.round(Math.cos(angle) * distance)}px`,
        ty: `${Math.round(Math.sin(angle) * distance)}px`,
        color: SPARK_COLORS[idx % SPARK_COLORS.length],
        size: idx % 2 === 0 ? 6 : 4,
      };
    });
  }, [triggerKey]);

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-6 top-1/2 z-20 -translate-y-1/2"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="animate-burst-particle absolute block rounded-full"
          style={
            {
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              '--tx': p.tx,
              '--ty': p.ty,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
};

interface ConfettiShowerProps {
  active: boolean;
}

const CONFETTI_COLORS = ['#059669', '#1E3A8A', '#D97706', '#0284C7', '#DC2626'];

export const ConfettiShower: React.FC<ConfettiShowerProps> = ({ active }) => {
  const pieces = useMemo(() => {
    return Array.from({ length: 34 }, (_, idx) => {
      const left = ((idx * 29) % 94) + 3;
      const delay = (idx % 9) * 90;
      const drift = ((idx % 5) - 2) * 32;
      const rot = (idx % 2 === 0 ? 1 : -1) * (180 + (idx % 4) * 90);
      return {
        id: idx,
        left: `${left}%`,
        delay: `${delay}ms`,
        drift: `${drift}px`,
        rot: `${rot}deg`,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        width: idx % 3 === 0 ? 8 : 6,
        height: idx % 2 === 0 ? 10 : 6,
      };
    });
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[360px] overflow-hidden"
    >
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="animate-confetti-fall absolute top-0 rounded-[2px]"
          style={
            {
              left: piece.left,
              width: `${piece.width}px`,
              height: `${piece.height}px`,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              '--drift': piece.drift,
              '--rot': piece.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
