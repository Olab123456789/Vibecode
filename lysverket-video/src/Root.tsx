import { Composition, Folder } from "remotion";
import { Lysverket } from "./Lysverket";
import { Chef } from "./scenes/Chef";
import { Kitchen } from "./scenes/Kitchen";
import { Opening } from "./scenes/Opening";
import { Outro } from "./scenes/Outro";
import { Place } from "./scenes/Place";
import { Star } from "./scenes/Star";

const W = 1080;
const H = 1920;

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Lysverket-Scenes">
      <Composition id="Opening" component={Opening} width={W} height={H} fps={30} durationInFrames={135} />
      <Composition id="Place" component={Place} width={W} height={H} fps={30} durationInFrames={195} />
      <Composition id="Kitchen" component={Kitchen} width={W} height={H} fps={30} durationInFrames={225} />
      <Composition id="Chef" component={Chef} width={W} height={H} fps={30} durationInFrames={165} />
      <Composition id="Star" component={Star} width={W} height={H} fps={30} durationInFrames={135} />
      <Composition id="Outro" component={Outro} width={W} height={H} fps={30} durationInFrames={135} />
    </Folder>
    <Composition id="Lysverket" component={Lysverket} width={W} height={H} fps={30} durationInFrames={900} />
  </>
);
