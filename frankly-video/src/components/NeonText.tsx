import React from 'react';
import { NEON_SHADOWS } from '../constants';

type NeonColor = 'cyan' | 'magenta' | 'gold' | 'green';

export const NeonText: React.FC<{
  children: React.ReactNode;
  color?: NeonColor;
  size?: number;
  weight?: number;
  style?: React.CSSProperties;
  glow?: boolean;
}> = ({ children, color = 'cyan', size = 80, weight = 900, style = {}, glow = true }) => {
  const colorMap: Record<NeonColor, string> = {
    cyan: '#00E5FF',
    magenta: '#FF00AA',
    gold: '#FFD700',
    green: '#39FF14',
  };

  return (
    <div
      style={{
        fontFamily: "'Arial Black', 'Impact', sans-serif",
        fontSize: size,
        fontWeight: weight,
        color: colorMap[color],
        textShadow: glow ? NEON_SHADOWS[color] : undefined,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        lineHeight: 1.1,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const NeonLabel: React.FC<{
  children: React.ReactNode;
  color?: NeonColor;
  size?: number;
}> = ({ children, color = 'cyan', size = 32 }) => {
  const colorMap: Record<NeonColor, string> = {
    cyan: '#00E5FF',
    magenta: '#FF00AA',
    gold: '#FFD700',
    green: '#39FF14',
  };

  return (
    <div
      style={{
        fontFamily: "'Arial', sans-serif",
        fontSize: size,
        fontWeight: 400,
        color: '#FFFFFF',
        opacity: 0.85,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        borderLeft: `3px solid ${colorMap[color]}`,
        paddingLeft: 20,
        boxShadow: `inset 3px 0 0 ${colorMap[color]}`,
        lineHeight: 1.6,
      }}
    >
      {children}
    </div>
  );
};
