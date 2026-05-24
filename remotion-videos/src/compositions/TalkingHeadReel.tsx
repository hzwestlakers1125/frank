import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ─── Timing (frames at 30fps) ───────────────────────────────────────────────
const HOOK_START = 0;
const HOOK_END = 150; // 0–5s
const BODY_START = 150;
const BODY_END = 1050; // 5–35s
const CTA_START = 1050;
const CTA_END = 1350; // 35–45s

// ─── Brand tokens ────────────────────────────────────────────────────────────
const BG = "#ffffff";
const FG = "#0a0a0a";
const ACCENT = "#0a0a0a";
const SUBTITLE_BG = "rgba(0,0,0,0.82)";

// ─── Helpers ─────────────────────────────────────────────────────────────────
function useFadeIn(startFrame: number, durationFrames = 20) {
  const frame = useCurrentFrame();
  return interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

// ─── Camera placeholder ──────────────────────────────────────────────────────
// Replace this with <Video src={staticFile("your-footage.mp4")} /> in production
const CameraPlaceholder: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div
    style={{
      background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      ...style,
    }}
  >
    <div style={{ textAlign: "center", color: "#555" }}>
      <div style={{ fontSize: 48, marginBottom: 8 }}>🎥</div>
      <div style={{ fontFamily: "sans-serif", fontSize: 18 }}>Camera Footage Here</div>
      <div style={{ fontFamily: "sans-serif", fontSize: 13, marginTop: 4, opacity: 0.6 }}>
        Replace with {"<Video src={staticFile('your-clip.mp4')} />"}
      </div>
    </div>
  </div>
);

// ─── Subtitle bar ─────────────────────────────────────────────────────────────
const SubtitleBar: React.FC<{ text: string; opacity: number }> = ({ text, opacity }) => (
  <div
    style={{
      background: SUBTITLE_BG,
      padding: "18px 36px",
      borderRadius: 6,
      opacity,
    }}
  >
    <span
      style={{
        fontFamily: "'Arial Black', Arial, sans-serif",
        fontWeight: 900,
        fontSize: 44,
        color: "#ffffff",
        textShadow: "0 2px 8px rgba(0,0,0,0.7)",
        lineHeight: 1.25,
        letterSpacing: -0.5,
        display: "block",
        textAlign: "center",
      }}
    >
      {text}
    </span>
  </div>
);

// ─── Hook section (0–5s): full-frame camera + bold subtitle ──────────────────
const HookSection: React.FC = () => {
  const subtitleOpacity = useFadeIn(30);
  return (
    <AbsoluteFill>
      <CameraPlaceholder style={{ width: "100%", height: "100%" }} />
      {/* Gradient overlay */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 50%)",
        }}
      />
      {/* Bold subtitle */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0 40px 160px",
        }}
      >
        <div style={{ opacity: subtitleOpacity, width: "100%" }}>
          <SubtitleBar text="Replace with your hook text" opacity={1} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── Body section (5–35s): split screen ──────────────────────────────────────
const BODY_SUBTITLES = [
  { text: "Point one goes here.", startFrame: 0, endFrame: 200 },
  { text: "Point two goes here.", startFrame: 200, endFrame: 400 },
  { text: "Point three goes here.", startFrame: 400, endFrame: 600 },
  { text: "Point four goes here.", startFrame: 600, endFrame: 800 },
  { text: "Wrap-up sentence here.", startFrame: 800, endFrame: 900 },
];

const CONTENT_CARDS = [
  { headline: "Key Point #1", body: "Your first main idea or stat goes here." },
  { headline: "Key Point #2", body: "Your second main idea or stat goes here." },
  { headline: "Key Point #3", body: "Your third main idea or stat goes here." },
];

const ContentCard: React.FC<{ item: (typeof CONTENT_CARDS)[0]; delay: number }> = ({ item, delay }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const progress = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 100 } });
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [30, 0]);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        background: BG,
        border: `2px solid ${FG}`,
        borderRadius: 12,
        padding: "28px 32px",
        marginBottom: 20,
      }}
    >
      <div
        style={{
          fontFamily: "'Arial Black', Arial, sans-serif",
          fontWeight: 900,
          fontSize: 32,
          color: FG,
          marginBottom: 8,
        }}
      >
        {item.headline}
      </div>
      <div style={{ fontFamily: "Arial, sans-serif", fontSize: 24, color: "#444", lineHeight: 1.4 }}>
        {item.body}
      </div>
    </div>
  );
};

const BodySection: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ flexDirection: "column" }}>
      {/* Top half: content cards */}
      <div
        style={{
          flex: 1,
          background: BG,
          padding: "48px 40px 24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Section label */}
        <div
          style={{
            fontFamily: "'Arial Black', Arial, sans-serif",
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#aaa",
            marginBottom: 28,
          }}
        >
          Frankly Marketing
        </div>
        {CONTENT_CARDS.map((card, i) => (
          <ContentCard key={i} item={card} delay={i * 90} />
        ))}
      </div>

      {/* Bottom half: camera footage */}
      <div style={{ height: "45%", position: "relative" }}>
        <CameraPlaceholder style={{ width: "100%", height: "100%" }} />
        {/* Subtitle bar */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: 40,
            right: 40,
          }}
        >
          {BODY_SUBTITLES.map((sub, i) => {
            const localFrame = frame;
            const active = localFrame >= sub.startFrame && localFrame < sub.endFrame;
            const opacity = active
              ? interpolate(localFrame, [sub.startFrame, sub.startFrame + 15], [0, 1], {
                  extrapolateRight: "clamp",
                })
              : 0;
            return opacity > 0 ? <SubtitleBar key={i} text={sub.text} opacity={opacity} /> : null;
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── CTA section (35–45s): full-frame camera + lower third ───────────────────
const CtaSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lowerThirdProgress = spring({ frame: frame - 15, fps, config: { damping: 14 } });
  const lowerThirdX = interpolate(lowerThirdProgress, [0, 1], [-500, 0]);
  const ctaOpacity = useFadeIn(30);

  return (
    <AbsoluteFill>
      <CameraPlaceholder style={{ width: "100%", height: "100%" }} />
      <AbsoluteFill
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 55%)" }}
      />
      <AbsoluteFill
        style={{ justifyContent: "flex-end", alignItems: "flex-start", padding: "0 0 200px 40px" }}
      >
        {/* Branded lower third */}
        <div style={{ transform: `translateX(${lowerThirdX}px)` }}>
          <div
            style={{
              background: ACCENT,
              display: "inline-block",
              padding: "10px 28px",
              marginBottom: 10,
            }}
          >
            <span
              style={{
                fontFamily: "'Arial Black', Arial, sans-serif",
                fontWeight: 900,
                fontSize: 28,
                color: "#ffffff",
                letterSpacing: 1,
              }}
            >
              YOUR NAME
            </span>
          </div>
          <div>
            <span
              style={{
                fontFamily: "Arial, sans-serif",
                fontSize: 22,
                color: "rgba(255,255,255,0.85)",
              }}
            >
              Founder, Frankly Marketing
            </span>
          </div>
        </div>
      </AbsoluteFill>
      {/* CTA text */}
      <AbsoluteFill
        style={{ justifyContent: "flex-end", alignItems: "center", padding: "0 40px 80px" }}
      >
        <div style={{ opacity: ctaOpacity, textAlign: "center" }}>
          <div
            style={{
              fontFamily: "'Arial Black', Arial, sans-serif",
              fontWeight: 900,
              fontSize: 40,
              color: "#ffffff",
              textShadow: "0 2px 12px rgba(0,0,0,0.8)",
              marginBottom: 8,
            }}
          >
            Your CTA text here
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── Root composition ─────────────────────────────────────────────────────────
export const TalkingHeadReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Sequence from={HOOK_START} durationInFrames={HOOK_END - HOOK_START}>
        <HookSection />
      </Sequence>
      <Sequence from={BODY_START} durationInFrames={BODY_END - BODY_START}>
        <BodySection />
      </Sequence>
      <Sequence from={CTA_START} durationInFrames={CTA_END - CTA_START}>
        <CtaSection />
      </Sequence>
    </AbsoluteFill>
  );
};
