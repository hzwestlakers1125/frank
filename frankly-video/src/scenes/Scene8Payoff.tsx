import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing, Audio, staticFile } from 'remotion';
import { NeonRings, NeonParticles } from '../components/NeonRings';
import { GOLD, CYAN, MAGENTA, BG } from '../constants';

export const Scene8Payoff: React.FC<{ audioFile?: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const bgFlash = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const wordProgress = interpolate(frame, [5, 22], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const itProgress = interpolate(frame, [20, 38], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const subProgress = interpolate(frame, [45, 65], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const glowPulse = Math.sin(frame * 0.1) * 0.4 + 0.6;
  const superGlow = Math.sin(frame * 0.08) * 0.5 + 0.5;

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden', background: BG }}>
      {/* Gold ambient glow background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 80% 70% at 50% 50%, ${GOLD}30 0%, transparent 70%)`,
          opacity: bgFlash * superGlow,
        }}
      />

      {/* Corner neon accents */}
      <div style={{ position: 'absolute', inset: 0 }}>
        {[
          { top: 0, left: 0 },
          { top: 0, right: 0 },
          { bottom: 0, left: 0 },
          { bottom: 0, right: 0 },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 120,
              height: 120,
              borderTop: i < 2 ? `3px solid ${GOLD}` : undefined,
              borderBottom: i >= 2 ? `3px solid ${GOLD}` : undefined,
              borderLeft: i % 2 === 0 ? `3px solid ${GOLD}` : undefined,
              borderRight: i % 2 === 1 ? `3px solid ${GOLD}` : undefined,
              boxShadow: `0 0 ${16 * glowPulse}px ${GOLD}`,
              opacity: bgFlash,
              ...pos,
            }}
          />
        ))}
      </div>

      {/* Neon expanding rings */}
      <NeonRings color={GOLD} count={6} maxRadius={800} startFrame={0} stagger={5} />
      <NeonRings color={CYAN} count={4} maxRadius={600} startFrame={10} stagger={8} />

      {/* Particle bursts */}
      <NeonParticles color={GOLD} count={30} startFrame={0} />
      <NeonParticles color={CYAN} count={20} startFrame={8} />
      <NeonParticles color={MAGENTA} count={15} startFrame={15} />

      {/* Main text */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 0,
        }}
      >
        {/* WORTH */}
        <div
          style={{
            opacity: wordProgress,
            transform: `scale(${interpolate(wordProgress, [0, 1], [0.3, 1])}) translateY(${interpolate(wordProgress, [0, 1], [80, 0])}px)`,
            fontFamily: "'Arial Black', 'Impact', sans-serif",
            fontSize: 200,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            textShadow: `0 0 ${20 * glowPulse}px #FFFFFF60`,
            lineHeight: 0.9,
          }}
        >
          WORTH
        </div>

        {/* IT */}
        <div
          style={{
            opacity: itProgress,
            transform: `scale(${interpolate(itProgress, [0, 1], [2.5, 1])})`,
            fontFamily: "'Arial Black', 'Impact', sans-serif",
            fontSize: 320,
            fontWeight: 900,
            color: GOLD,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            textShadow: `0 0 ${30 * glowPulse}px ${GOLD}, 0 0 ${80 * glowPulse}px ${GOLD}, 0 0 ${150 * superGlow}px ${GOLD}60`,
            lineHeight: 0.85,
          }}
        >
          IT.
        </div>

        {/* Sub line */}
        <div
          style={{
            opacity: subProgress * 0.7,
            transform: `translateY(${interpolate(subProgress, [0, 1], [30, 0])}px)`,
            fontFamily: "'Arial', sans-serif",
            fontSize: 34,
            fontWeight: 300,
            color: '#FFFFFF',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginTop: 40,
            textAlign: 'center',
          }}
        >
          every uncomfortable monday morning
        </div>
      </div>

      {/* Scanlines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.12) 3px, rgba(0,0,0,0.12) 4px)`,
          pointerEvents: 'none',
        }}
      />

      {audioFile && <Audio src={staticFile(audioFile)} />}
    </div>
  );
};
