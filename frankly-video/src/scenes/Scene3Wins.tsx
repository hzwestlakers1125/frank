import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing, Audio, staticFile } from 'remotion';
import { NeonBackground } from '../components/NeonBackground';
import { NeonParticles } from '../components/NeonRings';
import { GOLD, CYAN, GREEN } from '../constants';

const BAR_DATA = [
  { h: 0.15, delay: 0 },
  { h: 0.28, delay: 8 },
  { h: 0.22, delay: 16 },
  { h: 0.45, delay: 24 },
  { h: 0.38, delay: 32 },
  { h: 0.75, delay: 40 },
  { h: 0.55, delay: 48 },
  { h: 0.95, delay: 56 },
];

export const Scene3Wins: React.FC<{ audioFile?: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const textProgress = interpolate(frame, [15, 30], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const subProgress = interpolate(frame, [60, 78], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const glowPulse = Math.sin(frame * 0.12) * 0.3 + 0.7;
  const barAreaHeight = 600;
  const barAreaY = height * 0.45;
  const barWidth = 100;
  const barSpacing = 20;

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden' }}>
      <NeonBackground accentColor={GREEN} intensity={0.8} />

      {/* Particles burst from peak bar */}
      <NeonParticles color={GOLD} count={25} startFrame={65} />

      {/* Bar chart */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {BAR_DATA.map(({ h, delay }, i) => {
          const barProgress = interpolate(frame, [delay, delay + 18], [0, 1], {
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          const barH = h * barAreaHeight * barProgress;
          const totalW = BAR_DATA.length * (barWidth + barSpacing) - barSpacing;
          const startX = (width - totalW) / 2;
          const x = startX + i * (barWidth + barSpacing);
          const y = barAreaY + barAreaHeight - barH;
          const isLast = i === BAR_DATA.length - 1;
          const color = isLast ? GOLD : GREEN;

          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                fill={`${color}30`}
                stroke={color}
                strokeWidth={2}
                filter={`drop-shadow(0 0 8px ${color})`}
              />
              {isLast && barProgress > 0.9 && (
                <circle
                  cx={x + barWidth / 2}
                  cy={y}
                  r={10}
                  fill={GOLD}
                  filter={`drop-shadow(0 0 ${15 * glowPulse}px ${GOLD})`}
                />
              )}
            </g>
          );
        })}

        {/* Baseline */}
        <line
          x1={60}
          y1={barAreaY + barAreaHeight}
          x2={width - 60}
          y2={barAreaY + barAreaHeight}
          stroke={CYAN}
          strokeWidth={2}
          opacity={0.6}
        />
      </svg>

      {/* Text overlay */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            opacity: textProgress,
            transform: `scale(${interpolate(textProgress, [0, 1], [0.8, 1])}) translateY(${interpolate(textProgress, [0, 1], [30, 0])}px)`,
            fontFamily: "'Arial Black', 'Impact', sans-serif",
            fontSize: 96,
            fontWeight: 900,
            color: GOLD,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            textShadow: `0 0 ${12 * glowPulse}px ${GOLD}, 0 0 ${40 * glowPulse}px ${GOLD}`,
            textAlign: 'center',
            lineHeight: 1.05,
            padding: '0 60px',
          }}
        >
          THE WIN<br />IS YOURS
        </div>

        <div
          style={{
            opacity: subProgress * 0.8,
            transform: `translateY(${interpolate(subProgress, [0, 1], [20, 0])}px)`,
            fontFamily: "'Arial', sans-serif",
            fontSize: 32,
            fontWeight: 300,
            color: '#FFFFFF',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          your strategy. your hustle.
        </div>
      </div>

      {audioFile && <Audio src={staticFile(audioFile)} />}
    </div>
  );
};
