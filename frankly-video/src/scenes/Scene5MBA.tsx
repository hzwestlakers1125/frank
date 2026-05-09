import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing, Audio, staticFile } from 'remotion';
import { NeonBackground } from '../components/NeonBackground';
import { CYAN, MAGENTA, GOLD, GREEN } from '../constants';

const ORBIT_ITEMS = [
  { label: 'OPERATIONS', color: CYAN, angle: 0, radius: 340 },
  { label: 'SALES', color: MAGENTA, angle: 90, radius: 360 },
  { label: 'FINANCE', color: GOLD, angle: 180, radius: 340 },
  { label: 'INSTINCT', color: GREEN, angle: 270, radius: 360 },
];

export const Scene5MBA: React.FC<{ audioFile?: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const cx = width / 2;
  const cy = height / 2 + 60;

  const orbitSpeed = 0.4; // degrees per frame
  const currentAngle = frame * orbitSpeed;

  const centerProgress = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const taglineProgress = interpolate(frame, [25, 45], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const glowPulse = Math.sin(frame * 0.08) * 0.3 + 0.7;

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden' }}>
      <NeonBackground accentColor={MAGENTA} intensity={0.7} />

      {/* Orbit rings (decorative circles) */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {[340, 360].map((r, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={i === 0 ? CYAN : MAGENTA}
            strokeWidth={0.8}
            strokeDasharray="6,12"
            opacity={0.25}
          />
        ))}

        {/* Orbiting dots */}
        {ORBIT_ITEMS.map(({ color, angle, radius }, i) => {
          const rad = ((angle + currentAngle) * Math.PI) / 180;
          const ox = cx + Math.cos(rad) * radius;
          const oy = cy + Math.sin(rad) * radius;

          const itemProgress = interpolate(frame, [i * 5, i * 5 + 15], [0, 1], {
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });

          return (
            <g key={i} opacity={itemProgress}>
              {/* Dot */}
              <circle cx={ox} cy={oy} r={10} fill={color} filter={`drop-shadow(0 0 10px ${color})`} />
              {/* Label */}
              <text
                x={ox}
                y={oy + (oy > cy ? 40 : -20)}
                textAnchor="middle"
                fill={color}
                fontSize={28}
                fontFamily="'Arial Black', sans-serif"
                fontWeight={900}
                letterSpacing="0.1em"
                filter={`drop-shadow(0 0 6px ${color})`}
              >
                {ORBIT_ITEMS[i].label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Center text */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: cy - 80,
          transform: `translate(-50%, -50%) scale(${interpolate(centerProgress, [0, 1], [0.5, 1])})`,
          opacity: centerProgress,
          textAlign: 'center',
          width: 500,
        }}
      >
        <div
          style={{
            fontFamily: "'Arial Black', 'Impact', sans-serif",
            fontSize: 56,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            lineHeight: 1.2,
            textShadow: `0 0 10px #FFFFFF40`,
          }}
        >
          YOU'RE LEARNING
        </div>
        <div
          style={{
            fontFamily: "'Arial Black', 'Impact', sans-serif",
            fontSize: 90,
            fontWeight: 900,
            color: MAGENTA,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            textShadow: `0 0 ${12 * glowPulse}px ${MAGENTA}, 0 0 ${40 * glowPulse}px ${MAGENTA}`,
            lineHeight: 1,
          }}
        >
          EVERYTHING
        </div>
      </div>

      {/* Bottom tagline */}
      <div
        style={{
          position: 'absolute',
          bottom: 160,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: taglineProgress * 0.7,
          transform: `translateY(${interpolate(taglineProgress, [0, 1], [20, 0])}px)`,
          fontFamily: "'Arial', sans-serif",
          fontSize: 28,
          fontWeight: 300,
          color: '#FFFFFF',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          padding: '0 80px',
        }}
      >
        World's most expensive MBA
      </div>

      {audioFile && <Audio src={staticFile(audioFile)} />}
    </div>
  );
};
