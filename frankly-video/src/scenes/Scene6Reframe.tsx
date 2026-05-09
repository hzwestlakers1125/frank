import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing, Audio, staticFile } from 'remotion';
import { NeonBackground } from '../components/NeonBackground';
import { CYAN, MAGENTA } from '../constants';

const CORRIDOR_LINES = 16;

export const Scene6Reframe: React.FC<{ audioFile?: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const cx = width / 2;
  const cy = height * 0.45;

  // Corridor lines draw themselves in
  const corridorProgress = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const text1Progress = interpolate(frame, [35, 55], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const text2Progress = interpolate(frame, [65, 85], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const glowPulse = Math.sin(frame * 0.1) * 0.3 + 0.7;

  // Slow zoom: vanishing point drifts slightly
  const vpDrift = interpolate(frame, [0, 120], [0, 20], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden' }}>
      <NeonBackground accentColor={CYAN} intensity={0.6} showGrid={false} />

      {/* John Wick corridor: perspective lines converging to vanishing point */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {Array.from({ length: CORRIDOR_LINES }).map((_, i) => {
          const t = i / (CORRIDOR_LINES - 1);
          // Wall lines: left wall, right wall, ceiling, floor converging lines
          const edgeX = interpolate(t, [0, 1], [-60, width + 60]);
          const edgeY = interpolate(t, [0, 1], [0, height]);

          const lineProgress = interpolate(frame, [i * 1.5, i * 1.5 + 25], [0, 1], {
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });

          const color = i % 3 === 0 ? CYAN : i % 3 === 1 ? MAGENTA : '#334466';
          const opacity = i % 3 === 2 ? 0.12 : 0.35;

          // Each line goes from edge to vanishing point
          const vpX = cx + vpDrift;
          const vpY = cy;
          const endX = vpX + (edgeX - vpX) * lineProgress;
          const endY = vpY + (edgeY - vpY) * lineProgress;

          return (
            <line
              key={i}
              x1={vpX}
              y1={vpY}
              x2={endX}
              y2={endY}
              stroke={color}
              strokeWidth={i % 3 === 2 ? 0.5 : 1}
              opacity={opacity * corridorProgress}
              filter={i % 3 < 2 ? `drop-shadow(0 0 3px ${color})` : undefined}
            />
          );
        })}

        {/* Glowing vanishing point */}
        <circle
          cx={cx + vpDrift}
          cy={cy}
          r={interpolate(glowPulse, [0, 1], [6, 12])}
          fill={CYAN}
          opacity={corridorProgress * 0.9}
          filter={`drop-shadow(0 0 ${20 * glowPulse}px ${CYAN})`}
        />
        {/* Expanding ring at vanishing point */}
        {[0, 20, 40].map((offset, i) => {
          const ringFrame = (frame + offset) % 60;
          const ringR = interpolate(ringFrame, [0, 60], [0, 120]);
          const ringOpacity = interpolate(ringFrame, [0, 30, 60], [0.8, 0.4, 0]);
          return (
            <circle
              key={i}
              cx={cx + vpDrift}
              cy={cy}
              r={ringR}
              fill="none"
              stroke={CYAN}
              strokeWidth={1}
              opacity={ringOpacity * corridorProgress}
            />
          );
        })}
      </svg>

      {/* Text */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingBottom: 280,
          gap: 30,
        }}
      >
        <div
          style={{
            opacity: text1Progress * 0.8,
            transform: `translateY(${interpolate(text1Progress, [0, 1], [30, 0])}px)`,
            fontFamily: "'Arial', sans-serif",
            fontSize: 38,
            fontWeight: 300,
            color: '#FFFFFF',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            textAlign: 'center',
            padding: '0 80px',
          }}
        >
          the uncertainty that scared me...
        </div>

        <div
          style={{
            opacity: text2Progress,
            transform: `scale(${interpolate(text2Progress, [0, 1], [0.85, 1])}) translateY(${interpolate(text2Progress, [0, 1], [40, 0])}px)`,
            fontFamily: "'Arial Black', 'Impact', sans-serif",
            fontSize: 76,
            fontWeight: 900,
            color: CYAN,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            textShadow: `0 0 ${12 * glowPulse}px ${CYAN}, 0 0 ${40 * glowPulse}px ${CYAN}`,
            textAlign: 'center',
            lineHeight: 1.1,
            padding: '0 60px',
          }}
        >
          KEEPS ME<br />SHOWING UP
        </div>
      </div>

      {audioFile && <Audio src={staticFile(audioFile)} />}
    </div>
  );
};
