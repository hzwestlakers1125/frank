import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing, Audio, staticFile } from 'remotion';
import { NeonBackground } from '../components/NeonBackground';
import { NeonRings } from '../components/NeonRings';
import { CYAN, MAGENTA, GOLD } from '../constants';

export const Scene2Years: React.FC<{ audioFile?: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const numProgress = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const textProgress = interpolate(frame, [22, 38], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const subProgress = interpolate(frame, [40, 55], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const glowPulse = Math.sin(frame * 0.1) * 0.3 + 0.7;
  const numDisplay = Math.round(interpolate(frame, [0, 18], [0, 3], { extrapolateRight: 'clamp' }));

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden' }}>
      <NeonBackground accentColor={GOLD} intensity={0.9} />

      {/* Expanding rings behind the 3 */}
      <NeonRings color={GOLD} count={5} maxRadius={600} startFrame={0} stagger={6} />

      {/* Big "3" */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            opacity: numProgress,
            transform: `scale(${interpolate(numProgress, [0, 1], [0.3, 1])})`,
            fontFamily: "'Arial Black', 'Impact', sans-serif",
            fontSize: 480,
            fontWeight: 900,
            color: GOLD,
            textShadow: `0 0 ${20 * glowPulse}px ${GOLD}, 0 0 ${60 * glowPulse}px ${GOLD}, 0 0 ${120 * glowPulse}px ${GOLD}80`,
            lineHeight: 0.85,
            userSelect: 'none',
          }}
        >
          {numDisplay}
        </div>

        {/* YEARS */}
        <div
          style={{
            opacity: textProgress,
            transform: `translateY(${interpolate(textProgress, [0, 1], [40, 0])}px)`,
            fontFamily: "'Arial Black', sans-serif",
            fontSize: 90,
            fontWeight: 900,
            color: CYAN,
            textTransform: 'uppercase',
            letterSpacing: '0.4em',
            textShadow: `0 0 10px ${CYAN}, 0 0 30px ${CYAN}`,
            marginTop: -20,
          }}
        >
          YEARS
        </div>

        {/* Sub text */}
        <div
          style={{
            opacity: subProgress * 0.7,
            transform: `translateY(${interpolate(subProgress, [0, 1], [20, 0])}px)`,
            fontFamily: "'Arial', sans-serif",
            fontSize: 34,
            fontWeight: 300,
            color: '#FFFFFF',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginTop: 40,
          }}
        >
          Frankly Marketing
        </div>
      </div>

      {/* Neon horizontal bars */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[0.3, 0.7].map((yRatio, i) => {
          const barProgress = interpolate(frame, [i * 8, i * 8 + 20], [0, 1], {
            extrapolateRight: 'clamp',
          });
          return (
            <line
              key={i}
              x1={0}
              y1={height * yRatio}
              x2={width * barProgress}
              y2={height * yRatio}
              stroke={i === 0 ? CYAN : MAGENTA}
              strokeWidth={1.5}
              opacity={0.5}
              filter={`drop-shadow(0 0 4px ${i === 0 ? CYAN : MAGENTA})`}
            />
          );
        })}
      </svg>

      {audioFile && <Audio src={staticFile(audioFile)} />}
    </div>
  );
};
