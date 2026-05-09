import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing, Audio, staticFile } from 'remotion';
import { NeonBackground } from '../components/NeonBackground';
import { CYAN, MAGENTA, BG } from '../constants';

export const Scene7Truth: React.FC<{ audioFile?: string }> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Split reveal: divider line sweeps across
  const dividerProgress = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const leftTextProgress = interpolate(frame, [18, 35], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const rightTextProgress = interpolate(frame, [28, 48], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const subProgress = interpolate(frame, [55, 75], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const glowPulse = Math.sin(frame * 0.12) * 0.3 + 0.7;
  const dividerX = width / 2;

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden' }}>
      {/* Left half — dark with cyan tint */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: dividerX,
          height,
          background: BG,
          overflow: 'hidden',
        }}
      >
        <NeonBackground accentColor={CYAN} intensity={0.6} showGrid={false} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingRight: 60,
          }}
        >
          <div
            style={{
              opacity: leftTextProgress,
              transform: `translateX(${interpolate(leftTextProgress, [0, 1], [-50, 0])}px)`,
              fontFamily: "'Arial Black', 'Impact', sans-serif",
              fontSize: 70,
              fontWeight: 900,
              color: CYAN,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              textShadow: `0 0 ${10 * glowPulse}px ${CYAN}, 0 0 ${30 * glowPulse}px ${CYAN}`,
              textAlign: 'right',
              lineHeight: 1.1,
            }}
          >
            NOT FOR<br />EVERYONE
          </div>
        </div>
      </div>

      {/* Right half — brighter with magenta neon flash */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: dividerX,
          width: dividerX,
          height,
          background: '#07020A',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse 80% 60% at 50% 50%, ${MAGENTA}25 0%, transparent 70%)`,
            opacity: glowPulse,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingLeft: 60,
          }}
        >
          <div
            style={{
              opacity: rightTextProgress * 0.75,
              transform: `translateX(${interpolate(rightTextProgress, [0, 1], [50, 0])}px)`,
              fontFamily: "'Arial', sans-serif",
              fontSize: 42,
              fontWeight: 300,
              color: '#FFFFFF',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              lineHeight: 1.6,
            }}
          >
            and that's<br />okay.
          </div>
        </div>
      </div>

      {/* Neon divider line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: dividerX - 1,
          width: 2,
          height: height * dividerProgress,
          background: `linear-gradient(to bottom, ${CYAN}, ${MAGENTA})`,
          boxShadow: `0 0 12px 4px ${CYAN}80`,
        }}
      />

      {/* Bottom CTA text */}
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: subProgress,
          transform: `translateY(${interpolate(subProgress, [0, 1], [30, 0])}px)`,
          fontFamily: "'Arial', sans-serif",
          fontSize: 32,
          fontWeight: 400,
          color: '#FFFFFF',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          padding: '0 80px',
        }}
      >
        But if you've got that itch...
      </div>

      {audioFile && <Audio src={staticFile(audioFile)} />}
    </div>
  );
};
