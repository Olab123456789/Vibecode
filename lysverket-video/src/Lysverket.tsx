import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Chef } from "./scenes/Chef";
import { Kitchen } from "./scenes/Kitchen";
import { Opening } from "./scenes/Opening";
import { Outro } from "./scenes/Outro";
import { Place } from "./scenes/Place";
import { Star } from "./scenes/Star";

// 6 scenes (990 frames) minus 5 × 18-frame fades = 900 frames = 30 s.
export const Lysverket: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Opening" durationInFrames={135}>
      <Opening />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 18 })} />
    <TransitionSeries.Sequence name="Place" durationInFrames={195}>
      <Place />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 18 })} />
    <TransitionSeries.Sequence name="Kitchen" durationInFrames={225}>
      <Kitchen />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 18 })} />
    <TransitionSeries.Sequence name="Chef" durationInFrames={165}>
      <Chef />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 18 })} />
    <TransitionSeries.Sequence name="Star" durationInFrames={135}>
      <Star />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 18 })} />
    <TransitionSeries.Sequence name="Outro" durationInFrames={135}>
      <Outro />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
