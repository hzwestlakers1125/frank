import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export const NeonRings: React.FC<{
  x?: number;
  y?: number;
  color?: string;
  count?: number;
  maxRadius?: number;
  startFrame?: number;
  stagger?: number;
}> = ({
  x,
  y,
  color = '#00E5FF',
  count = 4,
  maxRadius = 500,
  startFrame = 0,
  stagger = 8,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cx = x ?? width / 2;
  const cy = y ?? height / 2;

  return (
    <svg
      width={width}
      height={height}
      style={{ position: 'absolute', inset: 0 }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const localFrame = frame - startFrame - i * stagger;
        if (localFrame < 0) return null;

        const progress = interpolate(localFrame, [0, 60], [0, 1], {
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        const radius = interpolate(progress, [0, 1], [0, maxRadius]);
        const opacity = interpolate(progress, [0, 0.3, 1], [0, 0.9, 0]);

        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={2}
            opacity={opacity}
            filter={`drop-shadow(0 0 8px ${color})`}
          />
        );
      })}
    </svg>
  );
};

export const NeonParticles: React.FC<{
  color?: string;
  count?: number;
  startFrame?: number;
}> = ({ color = '#FFD700', count = 20, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Deterministic particle positions using index as seed
  const particles = Array.from({ length: count }).map((_, i) => {
    const angle = (i / count) * Math.PI * 2 + i * 0.5;
    const speed = 4 + (i % 5) * 2;
    const size = 3 + (i % 4) * 2;
    const startX = width / 2;
    const startY = height / 2;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;

    const opacity = interpolate(localFrame, [0, 10, 50], [0, 1, 0], {
      extrapolateRight: 'clamp',
    });

    return {
      x: startX + vx * localFrame,
      y: startY + vy * localFrame,
      size,
      opacity,
    };
  });

  return (
    <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
      {particles.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.size}
          fill={color}
          opacity={p.opacity}
          filter={`drop-shadow(0 0 6px ${color})`}
        />
      ))}
    </svg>
  );
};
