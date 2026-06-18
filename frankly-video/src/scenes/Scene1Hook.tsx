import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing, Audio, staticFile } from 'remotion';
import { NeonBackground } from '../components/NeonBackground';
import { CYAN, MAGENTA, GOLD, GREEN } from '../constants';

const ROLES = [
  { label: 'CEO', color: CYAN, delay: 0 },
  { label: 'INTERN', color: MAGENTA, delay: 12 },
  { label: 'ACCOUNTANT', color: GOLD, delay: 24 },
  { label: 'THERAPIST', color: GREEN, delay: 36 },
];

export const Scene1Hook: React.FC<{ audioFile?: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // "all before lunch" enters after all roles are on screen
  const lunchDelay = 55;
  const lunchProgress = interpolate(frame, [lunchDelay, lunchDelay + 12], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden' }}>
      <NeonBackground accentColor={CYAN} intensity={1.2} />

      {/* Role words */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 30,
          paddingTop: 80,
        }}
      >
        {ROLES.map(({ label, color, delay }) => {
          const progress = interpolate(frame, [delay, delay + 10], [0, 1], {
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
          });
          const glowPulse = Math.sin(frame * 0.12 + delay) * 0.3 + 0.7;

          return (
            <div
              key={label}
              style={{
                opacity: progress,
                transform: `scale(${interpolate(progress, [0, 1], [0.5, 1])}) translateY(${interpolate(progress, [0, 1], [60, 0])}px)`,
                fontFamily: "'Arial Black', 'Impact', sans-serif",
                fontSize: 130,
                fontWeight: 900,
                color,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                textShadow: `0 0 ${10 * glowPulse}px ${color}, 0 0 ${30 * glowPulse}px ${color}, 0 0 ${60 * glowPulse}px ${color}`,
                lineHeight: 1,
              }}
            >
              {label}
            </div>
          );
        })}

        {/* "all before lunch" */}
        <div
          style={{
            opacity: lunchProgress * 0.85,
            transform: `translateY(${interpolate(lunchProgress, [0, 1], [30, 0])}px)`,
            fontFamily: "'Arial', sans-serif",
            fontSize: 42,
            fontWeight: 400,
            color: '#FFFFFF',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginTop: 20,
          }}
        >
          — all before lunch.
        </div>
      </div>

      {/* Neon strike lines that flash in when each role appears */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {ROLES.map(({ color, delay }, i) => {
          const flashProgress = interpolate(frame, [delay, delay + 5], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const fadeOut = interpolate(frame, [delay + 5, delay + 20], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <line
              key={i}
              x1={0}
              y1={200 + i * 190}
              x2={width * flashProgress}
              y2={200 + i * 190}
              stroke={color}
              strokeWidth={1}
              opacity={fadeOut * 0.6}
              filter={`drop-shadow(0 0 6px ${color})`}
            />
          );
        })}
      </svg>

      {audioFile && <Audio src={staticFile(audioFile)} />}
    </div>
  );
};
