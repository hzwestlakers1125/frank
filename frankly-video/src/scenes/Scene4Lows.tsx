import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing, Audio, staticFile } from 'remotion';
import { NeonBackground } from '../components/NeonBackground';
import { CYAN, MAGENTA } from '../constants';

const WORDS = [
  { text: 'PERSONAL.', delay: 30, color: MAGENTA },
  { text: 'UNCOMFORTABLE.', delay: 50, color: CYAN },
  { text: 'REAL.', delay: 70, color: '#FF4444' },
];

export const Scene4Lows: React.FC<{ audioFile?: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const barAreaHeight = 500;
  const barAreaY = height * 0.25;

  // Line chart that dips down
  const lineProgress = interpolate(frame, [0, 35], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Glitch effect frames
  const glitchActive = frame > 20 && frame < 22;
  const glitch2Active = frame > 45 && frame < 47;

  const chartPoints = [
    [0, 0.1],
    [0.12, 0.05],
    [0.25, 0.15],
    [0.35, 0.08],
    [0.5, 0.25],
    [0.6, 0.45],
    [0.72, 0.65],
    [0.82, 0.78],
    [0.9, 0.88],
    [1.0, 0.95],
  ];

  const px = 80;
  const chartWidth = width - px * 2;
  const visiblePoints = chartPoints
    .filter(([t]) => t <= lineProgress)
    .concat(lineProgress < 1 ? [[lineProgress, interpolate(lineProgress, chartPoints.map(([t]) => t), chartPoints.map(([, v]) => v))]] : []);

  const pathD = visiblePoints
    .map(([t, v], i) => {
      const x = px + t * chartWidth;
      const y = barAreaY + v * barAreaHeight;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const glowPulse = Math.sin(frame * 0.15) * 0.4 + 0.6;

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden' }}>
      <NeonBackground accentColor={MAGENTA} intensity={1.1} />

      {/* Glitch overlay */}
      {(glitchActive || glitch2Active) && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `${MAGENTA}15`,
            mixBlendMode: 'screen',
          }}
        />
      )}

      {/* Chart */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* Dashed grid lines (falling reference) */}
        {[0.2, 0.5, 0.8].map((v, i) => (
          <line
            key={i}
            x1={px}
            y1={barAreaY + v * barAreaHeight}
            x2={width - px}
            y2={barAreaY + v * barAreaHeight}
            stroke={MAGENTA}
            strokeWidth={0.5}
            strokeDasharray="8,8"
            opacity={0.2}
          />
        ))}

        {/* Main line */}
        <path
          d={pathD}
          fill="none"
          stroke={MAGENTA}
          strokeWidth={3}
          filter={`drop-shadow(0 0 ${8 * glowPulse}px ${MAGENTA})`}
        />

        {/* Filled area under the line */}
        {visiblePoints.length > 1 && (
          <path
            d={`${pathD} L ${px + visiblePoints[visiblePoints.length - 1][0] * chartWidth} ${barAreaY + barAreaHeight} L ${px} ${barAreaY + barAreaHeight} Z`}
            fill={`${MAGENTA}18`}
          />
        )}

        {/* Arrow/dot at end of line */}
        {visiblePoints.length > 0 && (() => {
          const last = visiblePoints[visiblePoints.length - 1];
          return (
            <circle
              cx={px + last[0] * chartWidth}
              cy={barAreaY + last[1] * barAreaHeight}
              r={8}
              fill={MAGENTA}
              filter={`drop-shadow(0 0 12px ${MAGENTA})`}
            />
          );
        })()}

        {/* Baseline */}
        <line
          x1={px}
          y1={barAreaY + barAreaHeight}
          x2={width - px}
          y2={barAreaY + barAreaHeight}
          stroke={CYAN}
          strokeWidth={1.5}
          opacity={0.4}
        />
      </svg>

      {/* Staggered impact words */}
      <div
        style={{
          position: 'absolute',
          bottom: 300,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        {WORDS.map(({ text, delay, color }) => {
          const p = interpolate(frame, [delay, delay + 12], [0, 1], {
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
          });
          return (
            <div
              key={text}
              style={{
                opacity: p,
                transform: `translateX(${interpolate(p, [0, 1], [-60, 0])}px) scale(${interpolate(p, [0, 1], [0.8, 1])})`,
                fontFamily: "'Arial Black', 'Impact', sans-serif",
                fontSize: 84,
                fontWeight: 900,
                color,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                textShadow: `0 0 10px ${color}, 0 0 30px ${color}`,
                lineHeight: 1,
              }}
            >
              {text}
            </div>
          );
        })}
      </div>

      {audioFile && <Audio src={staticFile(audioFile)} />}
    </div>
  );
};
