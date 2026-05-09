import React from 'react';
import "./index.css";
import { Composition } from "remotion";
import { FranklyVideo, FranklyVideoProps } from "./FranklyVideo";
import { FALLBACK_DURATIONS, FPS, WIDTH, HEIGHT } from "./constants";

const totalFallbackFrames = FALLBACK_DURATIONS.reduce((sum, s) => sum + Math.ceil(s * FPS), 0);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FranklyVideo"
        component={FranklyVideo}
        durationInFrames={totalFallbackFrames}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          sceneDurations: FALLBACK_DURATIONS,
          hasAudio: true,
        } satisfies FranklyVideoProps}
      />
    </>
  );
};
