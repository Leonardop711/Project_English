import React, { useEffect, useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Flame, Zap, Award, Sparkles, Music } from 'lucide-react';
import { speechAnnouncer } from '../audio/SpeechAnnouncer';

interface ComboEffectsOverlayProps {
  combo: number;
  isBeatBroken: boolean;
}

interface MilestoneData {
  threshold: number;
  title: string;
  subtitle: string;
  color: string;
  glow: string;
  type: 'groove' | 'fire' | 'drop' | 'overdrive' | 'god';
}

const MILESTONES: Record<number, MilestoneData> = {
  5: {
    threshold: 5,
    title: 'IN THE GROOVE!',
    subtitle: '5 CLEAN KEYSTROKES // MELODY FLOWING',
    color: 'var(--neon-cyan)',
    glow: '0 0 22px rgba(0, 240, 255, 0.65)',
    type: 'groove',
  },
  10: {
    threshold: 10,
    title: 'ON FIRE!',
    subtitle: '10X STREAK // HARMONIC LAYER UNLOCKED',
    color: 'var(--neon-yellow)',
    glow: '0 0 26px rgba(255, 215, 0, 0.75)',
    type: 'fire',
  },
  20: {
    threshold: 20,
    title: 'BASS DROP!',
    subtitle: '20X STREAK // PEAK MOMENTUM',
    color: 'var(--neon-magenta)',
    glow: '0 0 30px rgba(255, 0, 85, 0.8)',
    type: 'drop',
  },
  35: {
    threshold: 35,
    title: 'OVERDRIVE!',
    subtitle: '35X FLAWLESS // EFFORTLESS FLOW',
    color: '#a855f7',
    glow: '0 0 34px rgba(168, 85, 247, 0.85)',
    type: 'overdrive',
  },
  50: {
    threshold: 50,
    title: 'CODE VIRTUOSO!',
    subtitle: '50X LEGENDARY STREAK',
    color: 'var(--neon-green)',
    glow: '0 0 38px rgba(0, 255, 102, 0.9)',
    type: 'god',
  },
};

interface FloatingTick {
  id: number;
  text: string;
  xOffset: number;
}

export const ComboEffectsOverlay: React.FC<ComboEffectsOverlayProps> = ({
  combo,
  isBeatBroken,
}) => {
  const [activeMilestone, setActiveMilestone] = useState<{
    data: MilestoneData;
    hits: number;
  } | null>(null);
  const [floatingTicks, setFloatingTicks] = useState<FloatingTick[]>([]);
  const prevComboRef = useRef<number>(combo);
  const tickCounterRef = useRef<number>(0);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const prev = prevComboRef.current;
    prevComboRef.current = combo;

    if (isBeatBroken || combo === 0) {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
      setActiveMilestone(null);
      setFloatingTicks([]);
      return;
    }

    if (combo > prev && combo > 0) {
      const id = ++tickCounterRef.current;
      const xOffset = (Math.random() - 0.5) * 60;
      const multiplier = combo >= 20 ? 'x4' : combo >= 10 ? 'x2' : combo >= 5 ? 'x1.5' : '';
      const text = multiplier ? `+STREAK ${multiplier}` : `+1`;

      setFloatingTicks((curr) => [...curr.slice(-3), { id, text, xOffset }]);

      setTimeout(() => {
        setFloatingTicks((curr) => curr.filter((t) => t.id !== id));
      }, 600);

      const milestone =
        MILESTONES[combo] ||
        (combo > 50 && combo % 25 === 0
          ? {
              threshold: combo,
              title: `UNSTOPPABLE ${combo}X!`,
              subtitle: 'MASTER RHYTHM STREAK',
              color: 'var(--neon-green)',
              glow: '0 0 35px rgba(0, 255, 102, 0.85)',
              type: 'god' as const,
            }
          : null);

      if (milestone) {
        if (hideTimerRef.current) {
          clearTimeout(hideTimerRef.current);
        }

        setActiveMilestone({ data: milestone, hits: combo });
        speechAnnouncer.announceCombo(combo);

        confetti({
          particleCount: combo >= 20 ? 45 : 25,
          spread: 70,
          origin: { y: 0.35 },
          colors: ['#00f0ff', '#ffd700', '#ff0055', '#00ff66', '#a855f7'],
        });

        hideTimerRef.current = setTimeout(() => {
          setActiveMilestone(null);
          hideTimerRef.current = null;
        }, 1400);
      }
    }
  }, [combo, isBeatBroken]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const renderIcon = (type: MilestoneData['type'], color: string) => {
    switch (type) {
      case 'fire':
        return <Flame size={24} color={color} />;
      case 'drop':
        return <Music size={24} color={color} />;
      case 'overdrive':
        return <Zap size={24} color={color} />;
      case 'god':
        return <Award size={26} color={color} />;
      default:
        return <Sparkles size={22} color={color} />;
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 40,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {floatingTicks.map((tick) => (
          <div
            key={tick.id}
            className="combo-tick-float"
            style={{
              position: 'absolute',
              transform: `translateX(${tick.xOffset}px)`,
              fontFamily: 'var(--font-hud)',
              fontSize: '0.82rem',
              fontWeight: 800,
              color:
                combo >= 20
                  ? 'var(--neon-magenta)'
                  : combo >= 10
                  ? 'var(--neon-yellow)'
                  : 'var(--neon-cyan)',
              letterSpacing: '1px',
              whiteSpace: 'nowrap',
            }}
          >
            {tick.text}
          </div>
        ))}
      </div>

      {activeMilestone && combo > 0 && !isBeatBroken && (
        <div
          style={{
            position: 'absolute',
            top: '18%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              background: 'rgba(6, 10, 20, 0.94)',
              border: `2px solid ${activeMilestone.data.color}`,
              boxShadow: activeMilestone.data.glow,
              borderRadius: '10px',
              padding: '12px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              backdropFilter: 'blur(8px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {renderIcon(activeMilestone.data.type, activeMilestone.data.color)}
              <span
                style={{
                  fontFamily: 'var(--font-hud)',
                  fontSize: '1.35rem',
                  fontWeight: 900,
                  color: activeMilestone.data.color,
                  letterSpacing: '1.5px',
                }}
              >
                {activeMilestone.data.title}
              </span>
            </div>

            <div
              style={{
                fontFamily: 'var(--font-hud)',
                fontSize: '0.75rem',
                color: '#e2e8f0',
                letterSpacing: '1px',
                fontWeight: 600,
              }}
            >
              {activeMilestone.data.subtitle}
            </div>

            <div
              style={{
                display: 'inline-block',
                background: 'rgba(255, 255, 255, 0.08)',
                padding: '2px 10px',
                borderRadius: '12px',
                fontSize: '0.72rem',
                color: activeMilestone.data.color,
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                marginTop: '2px',
              }}
            >
              ⚡ {activeMilestone.hits} HITS IN A ROW
            </div>
          </div>
        </div>
      )}
    </div>
  );
};