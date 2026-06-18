import React from 'react';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { wipe } from '@remotion/transitions/wipe';
import { slide } from '@remotion/transitions/slide';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Years } from './scenes/Scene2Years';
import { Scene3Wins } from './scenes/Scene3Wins';
import { Scene4Lows } from './scenes/Scene4Lows';
import { Scene5MBA } from './scenes/Scene5MBA';
import { Scene6Reframe } from './scenes/Scene6Reframe';
import { Scene7Truth } from './scenes/Scene7Truth';
import { Scene8Payoff } from './scenes/Scene8Payoff';
import { FALLBACK_DURATIONS, FPS } from './constants';

export type FranklyVideoProps = {
  sceneDurations?: number[];
  hasAudio?: boolean;
};

const TRANSITION_FRAMES = 12;

export const FranklyVideo: React.FC<FranklyVideoProps> = ({
  sceneDurations = FALLBACK_DURATIONS,
  hasAudio = false,
}) => {
  const durations = sceneDurations.map((s) => Math.ceil(s * FPS));

  const audioFile = (i: number) =>
    hasAudio ? `voiceover/frankly/scene-0${i + 1}.mp3` : undefined;

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={durations[0]}>
        <Scene1Hook audioFile={audioFile(0)} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={durations[1]}>
        <Scene2Years audioFile={audioFile(1)} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: 'from-left' })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={durations[2]}>
        <Scene3Wins audioFile={audioFile(2)} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: 'from-bottom' })}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={durations[3]}>
        <Scene4Lows audioFile={audioFile(3)} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={durations[4]}>
        <Scene5MBA audioFile={audioFile(4)} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: 'from-right' })}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={durations[5]}>
        <Scene6Reframe audioFile={audioFile(5)} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={durations[6]}>
        <Scene7Truth audioFile={audioFile(6)} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: 'from-bottom' })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence durationInFrames={durations[7]}>
        <Scene8Payoff audioFile={audioFile(7)} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
