import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { BG, CYAN, MAGENTA } from '../constants';

const GRID_COLS = 12;
const GRID_ROWS = 20;

export const NeonBackground: React.FC<{
  accentColor?: string;
  intensity?: number;
  showGrid?: boolean;
}> = ({ accentColor = CYAN, intensity = 1, showGrid = true }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const pulse = Math.sin(frame * 0.05) * 0.4 + 0.6;

  return (
    <div style={{ position: 'absolute', inset: 0, background: BG, overflow: 'hidden' }}>
      {/* Radial ambient glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 60% 50% at 50% 50%, ${accentColor}18 0%, transparent 70%)`,
          opacity: pulse * intensity,
        }}
      />

      {/* Grid lines */}
      {showGrid && (
        <svg
          width={width}
          height={height}
          style={{ position: 'absolute', inset: 0, opacity: 0.18 * intensity }}
        >
          {/* Vertical lines */}
          {Array.from({ length: GRID_COLS + 1 }).map((_, i) => {
            const x = (i / GRID_COLS) * width;
            return (
              <line
                key={`v${i}`}
                x1={x}
                y1={0}
                x2={x}
                y2={height}
                stroke={accentColor}
                strokeWidth={0.5}
              />
            );
          })}
          {/* Horizontal lines */}
          {Array.from({ length: GRID_ROWS + 1 }).map((_, i) => {
            const y = (i / GRID_ROWS) * height;
            return (
              <line
                key={`h${i}`}
                x1={0}
                y1={y}
                x2={width}
                y2={y}
                stroke={accentColor}
                strokeWidth={0.5}
              />
            );
          })}
        </svg>
      )}

      {/* Scanlines overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(0,0,0,0.15) 3px,
            rgba(0,0,0,0.15) 4px
          )`,
          pointerEvents: 'none',
        }}
      />

      {/* Drifting accent line top */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: accentColor,
          boxShadow: `0 0 12px 4px ${accentColor}`,
          opacity: 0.8,
        }}
      />

      {/* Drifting accent line bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: MAGENTA,
          boxShadow: `0 0 12px 4px ${MAGENTA}`,
          opacity: 0.8,
        }}
      />

      {/* Corner frame accents */}
      {[
        { top: 20, left: 20 },
        { top: 20, right: 20 },
        { bottom: 20, left: 20 },
        { bottom: 20, right: 20 },
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: 60,
            height: 60,
            borderTop: i < 2 ? `2px solid ${CYAN}` : undefined,
            borderBottom: i >= 2 ? `2px solid ${CYAN}` : undefined,
            borderLeft: i % 2 === 0 ? `2px solid ${CYAN}` : undefined,
            borderRight: i % 2 === 1 ? `2px solid ${CYAN}` : undefined,
            boxShadow: `0 0 10px ${CYAN}`,
            ...pos,
          }}
        />
      ))}
    </div>
  );
};
